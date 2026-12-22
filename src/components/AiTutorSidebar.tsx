import React, { useEffect, useRef, useState } from 'react';
import { Bot, Send, Sparkles, Trash2, X, ShieldCheck, AlertCircle } from 'lucide-react';
import { UnitData } from '../types';
import { MathText } from './MathText';
import {
  buildFullSyllabusMap,
  retrieveCrossSiteContext,
  serializeUnitFullContent,
} from '../utils/siteContext';

interface ChatMsg {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export const AiTutorSidebar: React.FC<{
  open: boolean;
  onToggle: () => void;
  units: UnitData[];
  activePageTitle: string;
  activeUnit: UnitData | null;
  katexReady: boolean;
}> = ({ open, onToggle, units, activePageTitle, activeUnit, katexReady }) => {
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        'Namaste! I am your **CHEM7012 AI Study Tutor** powered by **DeepSeek V4.1 Flash** (`100milionseek.top`). I can read the **entire page you currently have open** AND search across **all 8 Units, 49 topics & 55 PYQs**! Ask any doubt, derivation step, numerical check, or 2M/3M/5M/10M exam-writing structure.',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [apiStatus, setApiStatus] = useState<'checking' | 'ready' | 'missing_secret' | 'offline'>('checking');
  const [quotaLeft, setQuotaLeft] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    fetch('/api/health')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data) setApiStatus('offline');
        else setApiStatus(data.configured ? 'ready' : 'missing_secret');
      })
      .catch(() => setApiStatus('offline'));
  }, [open]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const sendMessage = async (textOverride?: string) => {
    const q = (textOverride ?? input).trim();
    if (!q || loading) return;

    const userMsg: ChatMsg = { id: `u_${Date.now()}`, role: 'user', content: q };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    if (!textOverride) setInput('');
    setLoading(true);

    try {
      const activePageContext = activeUnit
        ? serializeUnitFullContent(activeUnit)
        : `User is viewing: ${activePageTitle}.`;
      const siteSearchContext = retrieveCrossSiteContext(units, q, activeUnit?.id);
      const fullSyllabusMap = buildFullSyllabusMap(units);

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          activePageTitle,
          activePageContext,
          siteSearchContext,
          fullSyllabusMap,
          messages: nextHistory
            .filter((m) => m.id !== 'welcome')
            .slice(-10)
            .map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (data.quotaRemaining) setQuotaLeft(String(data.quotaRemaining));

      if (!res.ok) {
        setMessages((prev) => [
          ...prev,
          {
            id: `e_${Date.now()}`,
            role: 'assistant',
            content: `**Notice:** ${
              data.error ||
              'Could not reach `/api/chat`. Make sure the site is deployed on Cloudflare Pages with `HMS_API_KEY` added in Cloudflare Secrets.'
            }`,
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `a_${Date.now()}`,
            role: 'assistant',
            content: data.reply || 'I received an empty response. Please try asking again.',
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e_${Date.now()}`,
          role: 'assistant',
          content:
            '**Connection Notice:** `/api/chat` runs on Cloudflare Pages Functions (`_worker.js`). Deploy this build to Cloudflare Pages and add **`HMS_API_KEY`** under **Settings → Variables and Secrets (Encrypted)** to activate live AI answers!',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const quickPrompts = activeUnit
    ? [
        `Explain the hardest derivation in Unit ${activeUnit.number} in simple steps`,
        `What are the most guaranteed 5M questions in Unit ${activeUnit.number}?`,
        `Give me a 2M & 3M exam rapid-revision summary of Unit ${activeUnit.number}`,
        `Common mistakes students make in Unit ${activeUnit.number} numericals`,
      ]
    : [
        'Make a 3-day study plan for all 8 CHEM7012 Units',
        'Explain why electrons cannot exist inside the nucleus for 5M',
        'Explain CaC₂O₄·H₂O 3-step TGA curve with exact % losses',
        'Compare Secular vs. Transient equilibrium in a neat 2M table',
      ];

  return (
    <>
      {/* Always-visible Floating Side Edge AI Bot Button */}
      {!open && (
        <button
          className="ai-fab-btn"
          onClick={onToggle}
          aria-label="Open AI Study Tutor"
          title="Ask CHEM7012 AI Tutor (Reads Current Page + Whole Website)"
        >
          <Bot size={20} />
          <span className="ai-fab-text">AI Tutor</span>
          <span className="ai-live-dot" />
        </button>
      )}

      {/* Docked Side Drawer */}
      {open && (
        <aside className="ai-sidebar-drawer" aria-label="CHEM7012 AI Study Tutor">
          <div className="ai-sidebar-head">
            <div style={{ display: 'flex', alignItems: 'center', gap: 9, minWidth: 0 }}>
              <div className="ai-avatar"><Bot size={18} /></div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontWeight: 800, fontSize: '0.94rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                  CHEM7012 AI Tutor
                  {apiStatus === 'ready' && (
                    <span className="ai-status-pill ok"><ShieldCheck size={11} /> Live</span>
                  )}
                  {apiStatus === 'missing_secret' && (
                    <span className="ai-status-pill warn"><AlertCircle size={11} /> Add Secret</span>
                  )}
                </div>
                <div className="ai-context-sub" title={activePageTitle}>
                  Context: {activePageTitle} + All 8 Units
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 5 }}>
              <button
                className="pencil-mini-btn"
                onClick={() => setMessages((prev) => prev.slice(0, 1))}
                title="Clear conversation"
                aria-label="Clear chat"
              >
                <Trash2 size={14} />
              </button>
              <button className="pencil-mini-btn" onClick={onToggle} aria-label="Close AI Tutor">
                <X size={15} />
              </button>
            </div>
          </div>

          {apiStatus === 'missing_secret' && (
            <div className="ai-secret-banner">
              <strong>One-Time Cloudflare Setup:</strong> Add <code>HMS_API_KEY</code> (your <code>100milionseek.top</code> key) in <strong>Cloudflare Pages → Settings → Variables and Secrets (Encrypted)</strong> &amp; redeploy. Key never touches the browser!
            </div>
          )}

          <div className="ai-messages" ref={scrollRef}>
            {messages.map((m) => (
              <div key={m.id} className={`ai-msg ai-msg-${m.role}`}>
                <div className="ai-msg-bubble">
                  {m.content.split('\n\n').map((para, idx) => (
                    <p key={idx} style={{ margin: idx === 0 ? 0 : '8px 0 0' }}>
                      <MathText text={para} katexReady={katexReady} />
                    </p>
                  ))}
                </div>
              </div>
            ))}
            {loading && (
              <div className="ai-msg ai-msg-assistant">
                <div className="ai-msg-bubble ai-typing">
                  <Sparkles size={14} /> Reading {activeUnit ? `Unit ${activeUnit.number}` : 'full CHEM7012 site'} &amp; solving…
                </div>
              </div>
            )}
          </div>

          <div className="ai-quick-row">
            {quickPrompts.map((qp, i) => (
              <button key={i} className="ai-chip" onClick={() => sendMessage(qp)} disabled={loading}>
                {qp}
              </button>
            ))}
          </div>

          <form
            className="ai-input-bar"
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask any doubt on this page or any unit..."
              disabled={loading}
            />
            <button type="submit" className="ai-send-btn" disabled={loading || !input.trim()} aria-label="Send">
              <Send size={16} />
            </button>
          </form>

          {quotaLeft && (
            <div className="ai-quota-foot">
              100milionseek quota left: {Number(quotaLeft).toLocaleString()} tokens
            </div>
          )}
        </aside>
      )}
    </>
  );
};
