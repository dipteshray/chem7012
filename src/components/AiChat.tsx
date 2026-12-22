import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, MessageSquarePlus, RotateCcw, Send, Square, Trash2 } from 'lucide-react';
import { UnitData } from '../types';
import { MarkdownText, stripMarkdown } from './MathText';
import {
  buildFullSyllabusMap,
  retrieveCrossSiteContext,
  serializeUnitFullContent,
} from '../utils/siteContext';

export interface ChatMsg {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  ts: number;
}

export interface ChatThread {
  id: string;
  title: string;
  createdAt: number;
  updatedAt: number;
  messages: ChatMsg[];
}

const STORAGE_KEY = 'chem7012_ai_chats_v1';
const ACTIVE_KEY = 'chem7012_ai_active_chat_v1';
const MAX_THREADS = 60;
const MAX_MESSAGES_PER_THREAD = 300;

const WELCOME =
  'Namaste! I am your **CHEM7012 AI Study Tutor**. I read the **page you have open** and search **all 8 units, 49 topics and 55 solved PYQs** on this site before answering. Ask any doubt, derivation step, numerical, or how to structure a 2M/3M/5M/10M answer. Your chats are saved in this browser — start a new chat any time.';

function newThread(): ChatThread {
  const now = Date.now();
  return {
    id: `chat_${now}_${Math.random().toString(36).slice(2, 8)}`,
    title: 'New chat',
    createdAt: now,
    updatedAt: now,
    messages: [{ id: 'welcome', role: 'assistant', content: WELCOME, ts: now }],
  };
}

function loadThreads(): ChatThread[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    if (Array.isArray(parsed) && parsed.length) {
      return parsed.filter(
        (t) => t && typeof t.id === 'string' && Array.isArray(t.messages)
      ) as ChatThread[];
    }
  } catch {
    /* corrupted storage -> start fresh */
  }
  return [newThread()];
}

function persistThreads(threads: ChatThread[]) {
  // Keep long history, but stay safely inside localStorage limits:
  // drop oldest threads/messages until the payload fits.
  let list = threads.slice(0, MAX_THREADS).map((t) => ({
    ...t,
    messages: t.messages.slice(-MAX_MESSAGES_PER_THREAD),
  }));
  for (let attempt = 0; attempt < 8; attempt++) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
      return;
    } catch {
      if (list.length > 1) list = list.slice(0, -1);
      else if (list[0].messages.length > 20) list = [{ ...list[0], messages: list[0].messages.slice(-20) }];
      else return;
    }
  }
}

export const AiChat: React.FC<{
  units: UnitData[];
  activePageTitle: string;
  activeUnit: UnitData | null;
  katexReady: boolean;
  variant: 'drawer' | 'page';
}> = ({ units, activePageTitle, activeUnit, katexReady, variant }) => {
  const [threads, setThreads] = useState<ChatThread[]>(loadThreads);
  const [activeId, setActiveId] = useState<string>(() => {
    try {
      return localStorage.getItem(ACTIVE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const active = useMemo(
    () => threads.find((t) => t.id === activeId) || threads[0],
    [threads, activeId]
  );
  const messages = active?.messages || [];

  useEffect(() => {
    persistThreads(threads);
  }, [threads]);

  useEffect(() => {
    if (active) {
      try {
        localStorage.setItem(ACTIVE_KEY, active.id);
      } catch {
        /* ignore */
      }
    }
  }, [active]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, loading, activeId]);

  const updateThread = useCallback((id: string, fn: (t: ChatThread) => ChatThread) => {
    setThreads((prev) =>
      prev
        .map((t) => (t.id === id ? fn(t) : t))
        .sort((a, b) => b.updatedAt - a.updatedAt)
    );
  }, []);

  const startNewChat = useCallback(() => {
    const t = newThread();
    setThreads((prev) => [t, ...prev].slice(0, MAX_THREADS));
    setActiveId(t.id);
    inputRef.current?.focus();
  }, []);

  const deleteThread = useCallback(
    (id: string) => {
      setThreads((prev) => {
        const next = prev.filter((t) => t.id !== id);
        return next.length ? next : [newThread()];
      });
      if (id === activeId) setActiveId('');
    },
    [activeId]
  );

  const sendMessage = useCallback(
    async (textOverride?: string) => {
      const q = (textOverride ?? input).trim();
      if (!q || loading || !active) return;
      const threadId = active.id;
      const userMsg: ChatMsg = { id: `u_${Date.now()}`, role: 'user', content: q, ts: Date.now() };
      const assistantId = `a_${Date.now()}`;
      const history = [...active.messages.filter((m) => m.id !== 'welcome'), userMsg];

      updateThread(threadId, (t) => ({
        ...t,
        title: t.title === 'New chat' ? stripMarkdown(q).slice(0, 60) : t.title,
        updatedAt: Date.now(),
        messages: [...t.messages, userMsg, { id: assistantId, role: 'assistant', content: '', ts: Date.now() }],
      }));
      if (!textOverride) setInput('');
      setLoading(true);

      const controller = new AbortController();
      abortRef.current = controller;
      const timeout = window.setTimeout(() => controller.abort(), 180000);

      const setAssistant = (content: string) =>
        updateThread(threadId, (t) => ({
          ...t,
          updatedAt: Date.now(),
          messages: t.messages.map((m) => (m.id === assistantId ? { ...m, content } : m)),
        }));

      try {
        const activePageContext = activeUnit
          ? serializeUnitFullContent(activeUnit)
          : `User is viewing: ${activePageTitle}.`;
        const siteSearchContext = retrieveCrossSiteContext(units, q, activeUnit?.id);
        const fullSyllabusMap = buildFullSyllabusMap(units);

        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            stream: true,
            activePageTitle,
            activePageContext,
            siteSearchContext,
            fullSyllabusMap,
            messages: history.slice(-16).map((m) => ({ role: m.role, content: m.content })),
          }),
        });

        const contentType = res.headers.get('content-type') || '';
        if (!res.ok || !contentType.includes('text/event-stream') || !res.body) {
          const data = await res.json().catch(() => ({}));
          if (res.ok && data.reply) {
            setAssistant(String(data.reply));
          } else {
            setAssistant(
              `**Notice:** ${data.error || 'The AI tutor could not answer just now. Please try again in a moment.'}`
            );
          }
          return;
        }

        // Stream tokens in as they arrive.
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        let reply = '';
        let streamError = '';
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const events = buffer.split('\n\n');
          buffer = events.pop() || '';
          for (const evt of events) {
            for (const line of evt.split('\n')) {
              const trimmed = line.trim();
              if (!trimmed.startsWith('data:')) continue;
              const payload = trimmed.slice(5).trim();
              if (!payload || payload === '[DONE]') continue;
              try {
                const json = JSON.parse(payload);
                const delta =
                  json.choices?.[0]?.delta?.content ??
                  json.choices?.[0]?.message?.content ??
                  json.reply ??
                  '';
                if (delta) {
                  reply += delta;
                  setAssistant(reply);
                }
                if (json.error) streamError = json.error.message || String(json.error);
              } catch {
                /* partial JSON across chunks is handled by buffering lines */
              }
            }
          }
        }
        if (!reply) {
          setAssistant(
            streamError
              ? `**Notice:** ${streamError}`
              : 'I received an empty response. Please try asking again.'
          );
        }
      } catch (err) {
        const aborted = err instanceof DOMException && err.name === 'AbortError';
        setAssistant(
          aborted
            ? 'Stopped. Ask again whenever you are ready — your chat is saved.'
            : '**Connection notice:** Could not reach the AI tutor. Check your connection and try again; your chat history is saved in this browser.'
        );
      } finally {
        window.clearTimeout(timeout);
        abortRef.current = null;
        setLoading(false);
      }
    },
    [active, activePageTitle, activeUnit, input, loading, units, updateThread]
  );

  const retryLast = useCallback(() => {
    const lastUser = [...messages].reverse().find((m) => m.role === 'user');
    if (lastUser && !loading) {
      // Remove the failed/empty assistant tail before retrying.
      updateThread(active.id, (t) => {
        const msgs = [...t.messages];
        while (msgs.length && msgs[msgs.length - 1].role === 'assistant' && msgs[msgs.length - 1].id !== 'welcome') {
          msgs.pop();
        }
        if (msgs.length && msgs[msgs.length - 1].id === lastUser.id) msgs.pop();
        return { ...t, messages: msgs };
      });
      window.setTimeout(() => sendMessage(lastUser.content), 30);
    }
  }, [active, loading, messages, sendMessage, updateThread]);

  const quickPrompts = activeUnit
    ? [
        `Explain the hardest derivation in Unit ${activeUnit.number} in simple steps`,
        `What are the most guaranteed 5M questions in Unit ${activeUnit.number}?`,
        `Give me a 2M and 3M rapid-revision summary of Unit ${activeUnit.number}`,
        `Common mistakes students make in Unit ${activeUnit.number} numericals`,
      ]
    : [
        'Make a 3-day study plan for all 8 CHEM7012 units',
        'Explain why electrons cannot exist inside the nucleus, for 5M',
        'Explain the CaC2O4·H2O three-step TGA curve with exact % losses',
        'Compare secular vs transient equilibrium in a table',
      ];

  const copyMsg = async (m: ChatMsg) => {
    try {
      await navigator.clipboard.writeText(m.content);
      setCopiedId(m.id);
      window.setTimeout(() => setCopiedId(null), 1500);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div className={`ai-chat ai-chat-${variant}`}>
      <div className="ai-chat-toolbar">
        <button className="pill-btn" onClick={startNewChat} disabled={loading}>
          <MessageSquarePlus size={14} /> New chat
        </button>
        <select
          className="ai-thread-select"
          value={active?.id || ''}
          onChange={(e) => setActiveId(e.target.value)}
          aria-label="Saved chats"
        >
          {threads.map((t) => (
            <option key={t.id} value={t.id}>
              {t.title} ({t.messages.filter((m) => m.role === 'user').length})
            </option>
          ))}
        </select>
        <button
          className="pill-btn"
          onClick={() => active && deleteThread(active.id)}
          disabled={loading}
          title="Delete this chat"
          aria-label="Delete this chat"
        >
          <Trash2 size={14} />
        </button>
        {variant === 'drawer' && (
          <a className="pill-btn ai-open-page" href="/ai">
            Full AI page
          </a>
        )}
      </div>

      <div className="ai-messages" ref={scrollRef}>
        {messages.map((m) => (
          <div key={m.id} className={`ai-msg ai-msg-${m.role}`}>
            <div className="ai-msg-bubble">
              {m.content ? (
                <MarkdownText text={m.content} katexReady={katexReady} />
              ) : (
                <span className="ai-typing">Reading the site and solving…</span>
              )}
              {m.role === 'assistant' && m.content && m.id !== 'welcome' && (
                <div className="ai-msg-actions">
                  <button className="ai-mini-btn" onClick={() => copyMsg(m)} title="Copy answer">
                    {copiedId === m.id ? <Check size={13} /> : <Copy size={13} />}
                    {copiedId === m.id ? 'Copied' : 'Copy'}
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {messages.length <= 1 && (
        <div className="ai-quick-row">
          {quickPrompts.map((qp) => (
            <button key={qp} className="ai-chip" onClick={() => sendMessage(qp)} disabled={loading}>
              {qp}
            </button>
          ))}
        </div>
      )}

      <form
        className="ai-input-bar"
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage();
        }}
      >
        <textarea
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              sendMessage();
            }
          }}
          placeholder="Ask any doubt — derivation, numerical, PYQ, exam structure… (Enter to send, Shift+Enter for new line)"
          rows={2}
          disabled={loading}
          aria-label="Ask the AI tutor"
        />
        {loading ? (
          <button
            type="button"
            className="ai-send-btn"
            onClick={() => abortRef.current?.abort()}
            aria-label="Stop generating"
            title="Stop"
          >
            <Square size={15} />
          </button>
        ) : (
          <>
            {messages.some((m) => m.role === 'user') && (
              <button type="button" className="ai-send-btn ai-retry-btn" onClick={retryLast} aria-label="Retry last question" title="Retry last question">
                <RotateCcw size={15} />
              </button>
            )}
            <button type="submit" className="ai-send-btn" disabled={!input.trim()} aria-label="Send">
              <Send size={16} />
            </button>
          </>
        )}
      </form>
      <div className="ai-chat-foot">
        Chats save automatically in this browser. Answers use this site's notes and PYQs first.
      </div>
    </div>
  );
};
