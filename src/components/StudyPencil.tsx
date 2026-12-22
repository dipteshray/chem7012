import React, { useEffect, useState, useCallback } from 'react';
import { Eraser, Highlighter, Trash2, Underline, X } from 'lucide-react';

export type PencilTool =
  | 'off'
  | 'hl-yellow'
  | 'hl-green'
  | 'hl-blue'
  | 'hl-pink'
  | 'ul-red'
  | 'ul-blue'
  | 'eraser';

export interface SavedAnnotation {
  id: string;
  containerId: string;
  start: number;
  end: number;
  style: Exclude<PencilTool, 'off' | 'eraser'>;
}

const STORAGE_KEY = 'chem7012_user_annotations_v1';

export function loadAnnotations(): SavedAnnotation[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    const allowed = new Set(['hl-yellow', 'hl-green', 'hl-blue', 'hl-pink', 'ul-red', 'ul-blue']);
    return parsed.filter(
      (a) =>
        a &&
        typeof a.id === 'string' &&
        typeof a.containerId === 'string' &&
        typeof a.start === 'number' &&
        typeof a.end === 'number' &&
        a.end > a.start &&
        allowed.has(a.style)
    );
  } catch {
    return [];
  }
}

export function saveAnnotations(items: SavedAnnotation[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore quota errors
  }
}

// Compute character offset of a node/offset within an annotatable container (works for both Text & Element nodes on mobile/desktop)
function getCharOffset(container: HTMLElement, targetNode: Node, targetOffset: number): number | null {
  try {
    const r = document.createRange();
    r.selectNodeContents(container);
    r.setEnd(targetNode, targetOffset);
    return r.toString().length;
  } catch {
    return null;
  }
}

// Safely unwrap all previously painted annotation spans in the document
export function clearPaintedMarks(): void {
  const marks = document.querySelectorAll('span.user-mark[data-ann-id]');
  marks.forEach((el) => {
    const parent = el.parentNode;
    if (!parent) return;
    while (el.firstChild) parent.insertBefore(el.firstChild, el);
    parent.removeChild(el);
    parent.normalize();
  });
}

// Paint a single annotation across text nodes safely (never touches KaTeX internal math spans awkwardly)
function paintSingleAnnotation(ann: SavedAnnotation): void {
  const container = document.querySelector<HTMLElement>(`[data-annotatable="${CSS.escape(ann.containerId)}"]`);
  if (!container) return;

  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
  const segments: { node: Text; start: number; end: number }[] = [];
  let pos = 0;
  let cur: Node | null;

  while ((cur = walker.nextNode())) {
    const txt = cur as Text;
    const len = txt.textContent?.length || 0;
    const nodeStart = pos;
    const nodeEnd = pos + len;
    pos = nodeEnd;

    if (nodeEnd <= ann.start || nodeStart >= ann.end) continue;
    // Skip KaTeX internal math nodes to preserve equation rendering
    if (txt.parentElement?.closest('.katex')) continue;

    const segStart = Math.max(0, ann.start - nodeStart);
    const segEnd = Math.min(len, ann.end - nodeStart);
    if (segEnd > segStart) {
      segments.push({ node: txt, start: segStart, end: segEnd });
    }
  }

  for (const seg of segments) {
    try {
      const range = document.createRange();
      range.setStart(seg.node, seg.start);
      range.setEnd(seg.node, seg.end);
      const wrapper = document.createElement('span');
      wrapper.className = `user-mark user-mark-${ann.style}`;
      wrapper.setAttribute('data-ann-id', ann.id);
      wrapper.title = 'Highlighted by you (use Eraser to remove)';
      range.surroundContents(wrapper);
    } catch {
      // Skip partial node boundary edge cases safely
    }
  }
}

export function repaintAllAnnotations(annotations: SavedAnnotation[]): void {
  clearPaintedMarks();
  for (const ann of annotations) {
    paintSingleAnnotation(ann);
  }
}

export const StudyPencilBar: React.FC<{
  open: boolean;
  onClose: () => void;
  activeTool: PencilTool;
  onSelectTool: (t: PencilTool) => void;
  annotations: SavedAnnotation[];
  onAddAnnotation: (ann: SavedAnnotation) => void;
  onRemoveAnnotation: (id: string) => void;
  onClearAll: () => void;
}> = ({
  open,
  onClose,
  activeTool,
  onSelectTool,
  annotations,
  onAddAnnotation,
  onRemoveAnnotation,
  onClearAll,
}) => {
  const [toast, setToast] = useState<string>('');

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(''), 2400);
  }, []);

  const applyCurrentSelection = useCallback(
    (explicitClick = false) => {
      if (activeTool === 'off' || activeTool === 'eraser') return;
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed || sel.rangeCount === 0) {
        if (explicitClick) showToast('First select/highlight words in any note paragraph!');
        return;
      }
      const range = sel.getRangeAt(0);
      const startEl =
        range.startContainer.nodeType === Node.ELEMENT_NODE
          ? (range.startContainer as HTMLElement)
          : range.startContainer.parentElement;
      const endEl =
        range.endContainer.nodeType === Node.ELEMENT_NODE
          ? (range.endContainer as HTMLElement)
          : range.endContainer.parentElement;

      const containerA = startEl?.closest<HTMLElement>('[data-annotatable]');
      const containerB = endEl?.closest<HTMLElement>('[data-annotatable]');
      if (!containerA || containerA !== containerB) {
        if (explicitClick) showToast('Select text within a single note section or PYQ answer.');
        return;
      }

      const containerId = containerA.getAttribute('data-annotatable');
      if (!containerId) return;

      const startOff = getCharOffset(containerA, range.startContainer, range.startOffset);
      const endOff = getCharOffset(containerA, range.endContainer, range.endOffset);
      if (startOff === null || endOff === null || endOff <= startOff) return;

      const newAnn: SavedAnnotation = {
        id: `ann_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        containerId,
        start: startOff,
        end: endOff,
        style: activeTool,
      };
      onAddAnnotation(newAnn);
      sel.removeAllRanges();
      showToast('Marked & auto-saved in browser!');
    },
    [activeTool, onAddAnnotation, showToast]
  );

  // Instant desktop mouse-drag highlight when a pencil tool is active
  useEffect(() => {
    if (activeTool === 'off' || activeTool === 'eraser') return;
    const handleMouseUp = (e: MouseEvent) => {
      if ((e.target as HTMLElement)?.closest('.pencil-dock')) return;
      window.setTimeout(() => applyCurrentSelection(false), 30);
    };
    document.addEventListener('mouseup', handleMouseUp);
    return () => document.removeEventListener('mouseup', handleMouseUp);
  }, [activeTool, applyCurrentSelection]);

  // Listen for clicking an existing mark when Eraser mode is active
  useEffect(() => {
    if (activeTool !== 'eraser') return;
    const onClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest<HTMLElement>('span.user-mark[data-ann-id]');
      if (!target) return;
      const id = target.getAttribute('data-ann-id');
      if (id) {
        e.preventDefault();
        e.stopPropagation();
        onRemoveAnnotation(id);
        showToast('Highlight erased');
      }
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [activeTool, onRemoveAnnotation, showToast]);

  if (!open) return null;

  const tools: { id: PencilTool; label: string; swatch?: string; icon?: React.ReactNode }[] = [
    { id: 'hl-yellow', label: 'Yellow', swatch: '#fde047' },
    { id: 'hl-green', label: 'Mint', swatch: '#86efac' },
    { id: 'hl-blue', label: 'Sky', swatch: '#7dd3fc' },
    { id: 'hl-pink', label: 'Rose', swatch: '#f9a8d4' },
    { id: 'ul-red', label: 'Red Line', icon: <Underline size={15} color="#e11d48" /> },
    { id: 'ul-blue', label: 'Blue Wave', icon: <Underline size={15} color="#2563eb" /> },
    { id: 'eraser', label: 'Erase', icon: <Eraser size={15} /> },
  ];

  return (
    <div className="pencil-dock" role="toolbar" aria-label="Study Pencil Highlighter & Underline Tools">
      <div className="pencil-dock-top">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 800, fontSize: '0.82rem' }}>
          <Highlighter size={15} color="var(--accent)" />
          Study Pencil ({annotations.length} saved)
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {activeTool !== 'off' && activeTool !== 'eraser' && (
            <button
              className="pencil-apply-btn"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => applyCurrentSelection(true)}
              title="Apply active color to selected text (great for mobile!)"
            >
              Apply Mark
            </button>
          )}
          {annotations.length > 0 && (
            <button
              className="pencil-mini-btn"
              onClick={() => {
                if (window.confirm('Clear all saved highlights and underlines?')) {
                  onClearAll();
                }
              }}
              title="Clear all highlights"
            >
              <Trash2 size={13} /> Clear
            </button>
          )}
          <button
            className="pencil-mini-btn"
            onClick={() => {
              onSelectTool('off');
              onClose();
            }}
            aria-label="Close Study Pencil"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      <div className="pencil-tools-row">
        {tools.map((t) => (
          <button
            key={t.id}
            className={`pencil-tool-btn ${activeTool === t.id ? 'active' : ''}`}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => onSelectTool(activeTool === t.id ? 'off' : t.id)}
          >
            {t.swatch ? (
              <span className="pencil-swatch" style={{ background: t.swatch }} />
            ) : (
              t.icon
            )}
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      <div className="pencil-hint">
        {toast ? (
          <span style={{ color: 'var(--emerald)', fontWeight: 700 }}>{toast}</span>
        ) : activeTool === 'off' ? (
          'Tap a highlighter colour or underline above, then select text (on mobile, select words & tap "Apply Mark").'
        ) : activeTool === 'eraser' ? (
          'Eraser ON — tap any highlighted or underlined phrase to remove it.'
        ) : (
          'Active! Desktop: drag over any words. Mobile: long-press to select words, then tap "Apply Mark" above.'
        )}
      </div>
    </div>
  );
};
