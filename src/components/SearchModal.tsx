import React, { useMemo, useState, useEffect, useRef } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { UnitData } from '../types';
import { StarBadge } from './PyqCard';
import { stripMarkdown } from './MathText';

interface SearchResult {
  kind: 'topic' | 'subsection' | 'pyq';
  unitId: string;
  unitNumber: number;
  targetId: string;
  title: string;
  snippet: string;
  stars: 3 | 4 | 5;
  badge: string;
  searchBody: string;
}

export const SearchModal: React.FC<{
  open: boolean;
  onClose: () => void;
  units: UnitData[];
  onNavigate: (unitId: string, elementId?: string) => void;
}> = ({ open, onClose, units, onNavigate }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [open]);

  const index = useMemo<SearchResult[]>(() => {
    const items: SearchResult[] = [];
    for (const u of units) {
      for (const t of u.topics) {
        const subText = t.sections.map((s) => `${s.heading} ${s.paragraphs.join(' ')}`).join(' ');
        items.push({
          kind: 'topic',
          unitId: u.id,
          unitNumber: u.number,
          targetId: t.id,
          title: `${t.number} ${t.title}`,
          snippet: t.syllabusTag,
          stars: t.stars,
          badge: `Unit ${u.number} · Note`,
          searchBody: `${t.number} ${t.title} ${t.syllabusTag} ${t.intro} ${subText}`.toLowerCase(),
        });
        for (let si = 0; si < t.sections.length; si++) {
          const s = t.sections[si];
          items.push({
            kind: 'subsection',
            unitId: u.id,
            unitNumber: u.number,
            targetId: `${t.id}-sub-${si}`,
            title: `${t.number} · ${stripMarkdown(s.heading)}`,
            snippet: stripMarkdown(s.paragraphs[0] || '').slice(0, 140) || t.title,
            stars: t.stars,
            badge: `Unit ${u.number} · Section`,
            searchBody: `${s.heading} ${s.paragraphs.join(' ')} ${s.callout?.title || ''} ${t.title}`.toLowerCase(),
          });
        }
        for (const p of t.pyqs) {
          items.push({
            kind: 'pyq',
            unitId: u.id,
            unitNumber: u.number,
            targetId: `pyq-${p.id}`,
            title: stripMarkdown(p.question),
            snippet: `${p.years.join(', ')} · ${p.marks}`,
            stars: p.stars,
            badge: p.isModelExpected ? `Unit ${u.number} · Model Q` : `Unit ${u.number} · PYQ`,
            searchBody: `${p.question} ${p.years.join(' ')} ${p.answerBlocks.join(' ')}`.toLowerCase(),
          });
        }
      }
    }
    return items;
  }, [units]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return index.filter((x) => x.kind !== 'subsection' && x.stars === 5).slice(0, 16);
    const terms = q.split(/\s+/).filter(Boolean);
    return index
      .filter((item) => terms.every((term) => item.searchBody.includes(term)))
      .slice(0, 28);
  }, [query, index]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="search-modal" onClick={(e) => e.stopPropagation()}>
        <div className="search-input-row">
          <Search size={18} color="var(--text-soft)" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search any syllabus topic, derivation, formula, or PYQ year (e.g. Bateman, Bethe, SEMF, LIP, 2024)..."
          />
          <button className="icon-btn" onClick={onClose} aria-label="Close search">
            <X size={16} />
          </button>
        </div>
        <div className="search-results">
          {!query.trim() && (
            <div style={{ fontSize: '0.73rem', fontWeight: 700, color: 'var(--text-soft)', padding: '4px 10px 8px', textTransform: 'uppercase' }}>
              Top ★★★★★ Must-Do Syllabus Topics &amp; Burdwan PYQs
            </div>
          )}
          {results.length === 0 ? (
            <div style={{ padding: 28, textAlign: 'center', color: 'var(--text-soft)' }}>
              No matching syllabus topics, sections, or PYQs found for "{query}".
            </div>
          ) : (
            results.map((r) => (
              <button
                key={`${r.kind}-${r.targetId}`}
                className="search-hit"
                onClick={() => {
                  onNavigate(r.unitId, r.targetId);
                  onClose();
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span className="year-pill">{r.badge}</span>
                    <StarBadge stars={r.stars} />
                  </div>
                  <ArrowRight size={14} color="var(--text-soft)" />
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{r.title}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-soft)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {r.snippet}
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
