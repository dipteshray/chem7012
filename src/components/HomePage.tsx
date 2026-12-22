import React from 'react';
import {
  Atom,
  Award,
  BookOpen,
  Bot,
  Calculator,
  Compass,
  FileCheck2,
  Flame,
  Highlighter,
  Layers,
  Sparkles,
  Zap,
  ZoomIn,
  CalendarClock,
} from 'lucide-react';
import { FigureAsset, UnitData } from '../types';
import { StarBadge } from './PyqCard';

export const HomePage: React.FC<{
  units: UnitData[];
  totals: { topics: number; pyqs: number; realPyqs: number; hours: number; figures: number; pct: number };
  masteredTopics: string[];
  examDate: string;
  onNavigateUnit: (unitId: string, topicId?: string) => void;
  onOpenPyqBank: (stars?: 0 | 4 | 5) => void;
  onOpenExamCenter: () => void;
  onOpenToolkit: (tab: string) => void;
  onOpenAiTutor: () => void;
  onZoomFigure: (fig: FigureAsset) => void;
}> = ({
  units,
  totals,
  masteredTopics,
  examDate,
  onNavigateUnit,
  onOpenPyqBank,
  onOpenExamCenter,
  onOpenToolkit,
  onOpenAiTutor,
  onZoomFigure,
}) => {
  // Featured chapter diagrams curated across Units 1, 2, 5, 6, 8 for visual showcase
  const featuredFigures: { unitId: string; topicId: string; unitNum: number; fig: FigureAsset }[] = [];
  for (const u of units) {
    for (const t of u.topics) {
      if (t.figures?.length) {
        featuredFigures.push({ unitId: u.id, topicId: t.id, unitNum: u.number, fig: t.figures[0] });
        break;
      }
    }
  }

  const daysLeft = examDate
    ? Math.max(0, Math.ceil((new Date(examDate).getTime() - Date.now()) / 86400000))
    : null;
  const remainingTopics = Math.max(0, totals.topics - masteredTopics.length);
  const dailyPace = daysLeft && daysLeft > 0 ? Math.max(1, Math.ceil(remainingTopics / daysLeft)) : null;

  return (
    <div className="home-showcase">
      {/* 1. ANIMATED HERO SECTION WITH FLOATING ORBITAL GRAPHIC */}
      <section className="home-hero">
        <div className="home-hero-grid">
          <div className="home-hero-copy">
            <div className="hero-eyebrow">
              <Sparkles size={13} /> University of Burdwan · B.Sc. (Hons.) Chemistry NEP Sem VII · CHEM7012
            </div>
            <h1 className="home-hero-title">
              Nuclear Analytical General —{' '}
              <span className="gradient-text">Complete Notes, AI Tutor &amp; Written Exam Grader</span>
            </h1>
            <p className="hero-desc">
              Every single line of the official <strong>CHEM7012</strong> syllabus written in clear, colour-coded Indian-English textbook prose — packed with <strong>55 solved Burdwan 2M–10M written PYQs</strong>, <strong>12 interactive concept animations</strong>, <strong>6 live visual labs</strong>, a persistent <strong>Study Pencil</strong>, a full-site <strong>AI Doubt Tutor</strong>, and an <strong>AI Handwritten / PDF Exam Grader</strong>.
            </p>

            <div className="home-cta-row">
              <button className="cta-primary" onClick={() => onNavigateUnit('unit-1')}>
                <BookOpen size={17} /> Start Studying Notes
              </button>
              <button className="cta-accent" onClick={onOpenExamCenter}>
                <FileCheck2 size={17} /> AI Written Exam &amp; Grader
              </button>
              <button className="cta-glass" onClick={onOpenAiTutor}>
                <Bot size={17} /> Ask AI Tutor
              </button>
              <button className="cta-glass" onClick={() => onOpenToolkit('cram')}>
                <Zap size={17} color="var(--gold)" /> Night-Before Cram Sheet
              </button>
            </div>
          </div>

          {/* Live Animated Nuclear Atom & Mastery Gauge Card */}
          <div className="home-orbit-card">
            <svg viewBox="0 0 220 220" className="orbit-svg" aria-hidden="true">
              <defs>
                <radialGradient id="nucGlow" cx="40%" cy="40%">
                  <stop offset="0%" stopColor="#fde047" />
                  <stop offset="60%" stopColor="#0f5e52" />
                  <stop offset="100%" stopColor="#175d7a" />
                </radialGradient>
              </defs>
              <g className="orbit-spin-slow">
                <ellipse cx="110" cy="110" rx="88" ry="34" fill="none" stroke="rgba(99,102,241,0.45)" strokeWidth="2.2" transform="rotate(28 110 110)" />
                <circle cx="188" cy="150" r="6" fill="#175d7a" />
              </g>
              <g className="orbit-spin-rev">
                <ellipse cx="110" cy="110" rx="88" ry="34" fill="none" stroke="rgba(14,165,233,0.45)" strokeWidth="2.2" transform="rotate(-32 110 110)" />
                <circle cx="34" cy="156" r="6" fill="#8a5a00" />
              </g>
              <g className="orbit-spin-fast">
                <ellipse cx="110" cy="110" rx="88" ry="34" fill="none" stroke="rgba(225,29,72,0.4)" strokeWidth="2.2" transform="rotate(90 110 110)" />
                <circle cx="110" cy="22" r="5.5" fill="#9c2b3f" />
              </g>
              <circle cx="110" cy="110" r="24" fill="url(#nucGlow)" className="anim-pulse" />
              <text x="110" y="114" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="800">
                {totals.pct}%
              </text>
            </svg>
            <div style={{ textAlign: 'center', marginTop: 4 }}>
              <div style={{ fontWeight: 800, fontSize: '0.94rem' }}>
                {masteredTopics.length} / {totals.topics} Syllabus Topics Mastered
              </div>
              {daysLeft !== null ? (
                <div style={{ fontSize: '0.8rem', color: 'var(--accent)', fontWeight: 700, marginTop: 3 }}>
                  <CalendarClock size={13} style={{ verticalAlign: '-2px' }} /> {daysLeft} days to exam · Pace: {dailyPace} topics/day
                </div>
              ) : (
                <button
                  onClick={() => onOpenToolkit('notebook')}
                  style={{ background: 'none', border: 'none', color: 'var(--accent)', fontSize: '0.8rem', fontWeight: 700, marginTop: 3 }}
                >
                  + Set CHEM7012 Exam Date for Smart Pace →
                </button>
              )}
            </div>
          </div>
        </div>

        {/* 4 Highlight Stat Tiles */}
        <div className="hero-stats-grid">
          <div className="stat-card">
            <div className="stat-val" style={{ color: '#0f5e52' }}>8 Units · {totals.hours}h</div>
            <div className="stat-lbl">{totals.topics} Strict NEP Chapters</div>
          </div>
          <div className="stat-card">
            <div className="stat-val" style={{ color: '#8a5a00' }}>{totals.pyqs} Solved Qs</div>
            <div className="stat-lbl">2M / 3M / 4M / 5M / 8M / 10M</div>
          </div>
          <div className="stat-card">
            <div className="stat-val" style={{ color: '#14663f' }}>12 Animations</div>
            <div className="stat-lbl">+ 6 Live Visual Labs</div>
          </div>
          <div className="stat-card">
            <div className="stat-val" style={{ color: '#9c2b3f' }}>AI Tutor + Grader</div>
            <div className="stat-lbl">Typed · Photo · Multi-Page PDF</div>
          </div>
        </div>
      </section>

      {/* 2. SUBJECTIVE EXAM POWER TOOLS LAUNCHPAD (BENTO GRID) */}
      <section className="home-section">
        <div className="home-section-head">
          <div>
            <span className="anim-badge"><Award size={12} /> Built for 2M · 3M · 4M · 5M · 8M · 10M Burdwan Exams</span>
            <h2>Zero MCQs — Interactive Written Exam Toolkit</h2>
          </div>
          <button className="pill-btn" onClick={() => onOpenPyqBank(5)}>
            <Flame size={14} color="var(--gold)" /> View All ★★★★★ PYQs
          </button>
        </div>

        <div className="toolkit-bento">
          <button className="toolkit-card tk-rose" onClick={onOpenExamCenter}>
            <FileCheck2 size={24} />
            <h3>AI Written Exam &amp; Sheet Grader</h3>
            <p>Generate 25M/50M/75M written papers, upload photos or a multi-page PDF of handwritten answers &amp; get instant AI step-marking!</p>
          </button>

          <button className="toolkit-card tk-indigo" onClick={() => onOpenToolkit('derivations')}>
            <Compass size={24} />
            <h3>13-Proof Derivation Trainer</h3>
            <p>Master every Burdwan derivation (Electron Exclusion, Bohr–Wheeler, Q=0, Poisson, Bateman, Van Deemter) step-by-step with hints.</p>
          </button>

          <button className="toolkit-card tk-cyan" onClick={() => onOpenToolkit('numericals')}>
            <Calculator size={24} />
            <h3>11 Changed-Numbers Numericals</h3>
            <p>Practice infinite randomized Burdwan numericals (Rutherford, ⁹⁹Mo→⁹⁹ᵐTc, TGA CaC₂O₄, NAA, HPLC) with full unit-checked solutions.</p>
          </button>

          <button className="toolkit-card tk-amber" onClick={() => onOpenToolkit('diagrams')}>
            <Layers size={24} />
            <h3>Must-Draw Exam Diagram Gallery</h3>
            <p>All high-scoring curves &amp; instrument schematics in one place with the exact mandatory examiner labels to copy into your booklet.</p>
          </button>

          <button className="toolkit-card tk-emerald" onClick={() => onOpenToolkit('recall')}>
            <Zap size={24} />
            <h3>4-Deck Written Recall Cards</h3>
            <p>Spaced-repetition flip decks for 2M "Why?" reasons, exact formulas, comparison tables &amp; thermal/nuclear reactions.</p>
          </button>

          <button className="toolkit-card tk-purple" onClick={() => onOpenToolkit('notebook')}>
            <Highlighter size={24} />
            <h3>My Notebook, Audio &amp; Offline PWA</h3>
            <p>Access saved Study Pencil highlights, margin sticky notes, doubts, Constants Card, Audio Read-Aloud, Pomodoro &amp; JSON Sync.</p>
          </button>
        </div>
      </section>

      {/* 3. FEATURED CHAPTER DIAGRAMS & VISUAL SHOWCASE */}
      <section className="home-section">
        <div className="home-section-head">
          <div>
            <span className="anim-badge"><Atom size={12} /> Visual Chapter Highlights</span>
            <h2>Featured Exam Diagrams Across CHEM7012</h2>
          </div>
          <button className="pill-btn" onClick={() => onOpenToolkit('diagrams')}>
            Open Full Diagram Gallery →
          </button>
        </div>

        <div className="featured-fig-strip">
          {featuredFigures.slice(0, 6).map((item) => (
            <div key={item.fig.id} className="featured-fig-card">
              <div className="figure-img-frame" style={{ minHeight: 165 }} onClick={() => onZoomFigure(item.fig)}>
                <img src={item.fig.src} alt={item.fig.title} loading="lazy" style={{ maxHeight: 175 }} />
                <span className="zoom-chip"><ZoomIn size={12} /> Zoom</span>
              </div>
              <div className="figure-meta">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                  <span className="figure-badge badge-crop">Unit {item.unitNum}</span>
                  <button
                    className="pill-btn"
                    style={{ padding: '2px 9px', fontSize: '0.72rem' }}
                    onClick={() => onNavigateUnit(item.unitId, item.topicId)}
                  >
                    Read Chapter →
                  </button>
                </div>
                <div style={{ fontWeight: 800, fontSize: '0.88rem', lineHeight: 1.35 }}>{item.fig.title}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. COMPLETE 8-UNIT SYLLABUS CHAPTER DIRECTORY */}
      <section className="home-section">
        <div className="home-section-head">
          <div>
            <span className="anim-badge"><BookOpen size={12} /> Official University of Burdwan NEP Syllabus</span>
            <h2>Complete 8-Unit Textbook Directory (Jump to Any Topic)</h2>
          </div>
        </div>

        <div className="bento-grid">
          {units.map((u) => {
            const unitPyqs = u.topics.reduce((acc, t) => acc + t.pyqs.length, 0);
            const done = u.topics.filter((t) => masteredTopics.includes(t.id)).length;
            const pct = Math.round((done / u.topics.length) * 100);
            return (
              <div key={u.id} className="bento-unit-card" style={{ borderTop: `4px solid ${u.accent}` }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                  <span
                    style={{
                      fontSize: '0.74rem',
                      fontWeight: 800,
                      padding: '4px 10px',
                      borderRadius: 999,
                      background: `${u.accent}1a`,
                      color: u.accent,
                    }}
                  >
                    UNIT {u.number} · {u.hours} HRS
                  </span>
                  <StarBadge stars={u.stars} />
                </div>
                <button
                  onClick={() => onNavigateUnit(u.id)}
                  style={{ background: 'none', border: 'none', padding: 0, textAlign: 'left', color: 'var(--text)' }}
                >
                  <h3 style={{ fontSize: '1.12rem', lineHeight: 1.35 }}>{u.title}</h3>
                </button>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginTop: 2 }}>
                  {u.topics.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => onNavigateUnit(u.id, t.id)}
                      style={{
                        background: 'none',
                        border: 'none',
                        padding: '4px 0',
                        textAlign: 'left',
                        color: 'var(--text-muted)',
                        fontSize: '0.88rem',
                        lineHeight: 1.4,
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: 8,
                      }}
                    >
                      <span><strong>{t.number}</strong> {t.title}</span>
                      <span style={{ color: 'var(--gold)', flexShrink: 0, fontSize: '0.76rem' }}>{'★'.repeat(t.stars)}</span>
                    </button>
                  ))}
                </div>
                <div style={{ marginTop: 'auto', paddingTop: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--text-soft)', marginBottom: 6 }}>
                    <span>{u.topics.length} Topics · {unitPyqs} Solved Qs</span>
                    <span style={{ fontWeight: 700 }}>{pct}% Mastered</span>
                  </div>
                  <div style={{ height: 6, borderRadius: 999, background: 'var(--bg-subtle)', overflow: 'hidden' }}>
                    <div style={{ width: `${pct}%`, height: '100%', background: u.accent }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
