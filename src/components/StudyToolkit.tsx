import React, { useEffect, useState } from 'react';
import {
  Bookmark,
  Calculator,
  CalendarClock,
  CheckCircle2,
  Compass,
  Download,
  Eye,
  Flame,
  Layers,
  Lightbulb,
  Pause,
  Play,
  Printer,
  RefreshCw,
  RotateCcw,
  StickyNote,
  Timer,
  Upload,
  Volume2,
  VolumeX,
  Zap,
  ZoomIn,
} from 'lucide-react';
import { FigureAsset, UnitData } from '../types';
import { FormulaBlock, MathText } from './MathText';
import {
  ALL_DERIVATIONS,
  CHEM_CONSTANTS,
  GeneratedNumerical,
  NUMERICAL_GENERATORS,
  SUBJECTIVE_RECALL_CARDS,
} from '../utils/studyData';

export type ToolkitTab = 'derivations' | 'numericals' | 'cram' | 'diagrams' | 'recall' | 'notebook';

// Clean chemistry text for natural Web Speech API read-aloud
function cleanTextForSpeech(raw: string): string {
  return raw
    .replace(/\$\$[\s\S]+?\$\$/g, ' (equation shown on screen) ')
    .replace(/\$[^$]+\$/g, (m) =>
      m
        .replace(/\$/g, '')
        .replace(/\\text\{([^}]*)\}/g, '$1')
        .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '$1 divided by $2')
        .replace(/\\alpha/g, 'alpha')
        .replace(/\\beta/g, 'beta')
        .replace(/\\gamma/g, 'gamma')
        .replace(/\\lambda/g, 'lambda')
        .replace(/\\sigma/g, 'sigma')
        .replace(/\\Delta/g, 'delta')
        .replace(/\\to|\\rightarrow/g, ' yields ')
        .replace(/[_^{}\\]/g, ' ')
    )
    .replace(/[=*_`#]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export const StudyToolkit: React.FC<{
  tab: ToolkitTab;
  onSelectTab: (t: ToolkitTab) => void;
  units: UnitData[];
  katexReady: boolean;
  bookmarks: Record<string, 'revise' | 'doubt'>;
  stickyNotes: Record<string, string>;
  onUpdateSticky: (id: string, val: string) => void;
  onToggleBookmark: (id: string, kind: 'revise' | 'doubt') => void;
  examDate: string;
  onSetExamDate: (d: string) => void;
  annotationCount: number;
  onExportBackup: () => void;
  onImportBackup: (file: File) => void;
  onNavigateUnit: (unitId: string, topicId?: string) => void;
  onZoomFigure: (fig: FigureAsset) => void;
}> = ({
  tab,
  onSelectTab,
  units,
  katexReady,
  bookmarks,
  stickyNotes,
  onUpdateSticky,
  onToggleBookmark,
  examDate,
  onSetExamDate,
  annotationCount,
  onExportBackup,
  onImportBackup,
  onNavigateUnit,
  onZoomFigure,
}) => {
  // 1. Derivation Trainer State
  const [selectedDerId, setSelectedDerId] = useState(ALL_DERIVATIONS[0].id);
  const [revealedSteps, setRevealedSteps] = useState<number>(0);
  const [showHint, setShowHint] = useState(false);

  // 2. Dynamic Numerical Generator State
  const [selectedNumId, setSelectedNumId] = useState(NUMERICAL_GENERATORS[0].id);
  const [currentNum, setCurrentNum] = useState<GeneratedNumerical>(() => NUMERICAL_GENERATORS[0].generate());
  const [showNumSol, setShowNumSol] = useState(false);

  // 3. Recall Cards State (SM-2 confidence ratings)
  const [deckFilter, setDeckFilter] = useState<'all' | 'why' | 'formulas' | 'differences' | 'reactions'>('all');
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [cardRatings, setCardRatings] = useState<Record<string, 'forgot' | 'shaky' | 'solid'>>(() => {
    try {
      return JSON.parse(localStorage.getItem('chem7012_recall_ratings_v1') || '{}');
    } catch {
      return {};
    }
  });

  // 4. Pomodoro Timer State
  const [pomoSecs, setPomoSecs] = useState(25 * 60);
  const [pomoActive, setPomoActive] = useState(false);

  // 5. Audio Read-Aloud State
  const [speechUnitId, setSpeechUnitId] = useState(units[0]?.id || 'unit-1');
  const [speechRate, setSpeechRate] = useState(1.0);
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('chem7012_recall_ratings_v1', JSON.stringify(cardRatings));
    } catch {
      // ignore
    }
  }, [cardRatings]);

  useEffect(() => {
    if (!pomoActive || pomoSecs <= 0) return;
    const id = window.setInterval(() => setPomoSecs((s) => (s <= 1 ? 0 : s - 1)), 1000);
    return () => window.clearInterval(id);
  }, [pomoActive, pomoSecs]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const activeDer = ALL_DERIVATIONS.find((d) => d.id === selectedDerId) || ALL_DERIVATIONS[0];
  const filteredCards = SUBJECTIVE_RECALL_CARDS.filter((c) => deckFilter === 'all' || c.deck === deckFilter);
  const currentCard = filteredCards[cardIdx % Math.max(1, filteredCards.length)];

  const startReadAloud = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = units.find((x) => x.id === speechUnitId) || units[0];
    const summary = u.topics
      .map((t) => `Section ${t.number}: ${t.title}. ${t.intro} ${t.sections.map((s) => s.heading + '. ' + s.paragraphs[0]).join(' ')}`)
      .join(' ');
    const utt = new SpeechSynthesisUtterance(cleanTextForSpeech(summary).slice(0, 7000));
    utt.rate = speechRate;
    utt.lang = 'en-IN';
    utt.onend = () => setSpeaking(false);
    utt.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utt);
  };

  const stopReadAloud = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  };

  const tabs: { id: ToolkitTab; label: string; icon: React.ReactNode }[] = [
    { id: 'derivations', label: '13 Derivations', icon: <Compass size={15} /> },
    { id: 'numericals', label: '11 Numericals', icon: <Calculator size={15} /> },
    { id: 'cram', label: 'Night-Before Cram', icon: <Zap size={15} /> },
    { id: 'diagrams', label: 'Diagram Gallery', icon: <Layers size={15} /> },
    { id: 'recall', label: 'Recall Cards', icon: <Flame size={15} /> },
    { id: 'notebook', label: 'Notebook & Tools', icon: <StickyNote size={15} /> },
  ];

  // Collect all figures across all 8 units for Diagram Gallery
  const allFigures: { unitNum: number; unitId: string; topicId: string; topicTitle: string; fig: FigureAsset }[] = [];
  for (const u of units) {
    for (const t of u.topics) {
      for (const f of t.figures || []) {
        allFigures.push({ unitNum: u.number, unitId: u.id, topicId: t.id, topicTitle: `${t.number} ${t.title}`, fig: f });
      }
    }
  }

  return (
    <div>
      {/* Toolkit Switcher Bar */}
      <div className="filter-bar">
        {tabs.map((t) => (
          <button
            key={t.id}
            className={`pill-btn ${tab === t.id ? 'active' : ''}`}
            onClick={() => onSelectTab(t.id)}
          >
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      {/* ================= TAB 1: 13-PROOF DERIVATION TRAINER ================= */}
      {tab === 'derivations' && (
        <div className="topic-card">
          <div className="hero-eyebrow"><Compass size={13} /> Step-by-Step Proof Mastery (3M–8M Written Exams)</div>
          <h2 className="topic-title" style={{ marginBottom: 12 }}>Interactive Derivation Trainer (All 13 CHEM7012 Proofs)</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 18 }}>
            {ALL_DERIVATIONS.map((d) => (
              <button
                key={d.id}
                className={`pill-btn ${selectedDerId === d.id ? 'active' : ''}`}
                onClick={() => {
                  setSelectedDerId(d.id);
                  setRevealedSteps(0);
                  setShowHint(false);
                }}
              >
                U{d.unit} · {d.title.slice(0, 32)}…
              </button>
            ))}
          </div>

          <div className="callout-box callout-definition">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 6 }}>
              <span className="star-badge star-5">Unit {activeDer.unit} · {activeDer.marks}</span>
              <span className="year-pill">{activeDer.years}</span>
            </div>
            <h3 style={{ fontSize: '1.15rem', marginBottom: 10 }}>{activeDer.title}</h3>
            <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--accent)', marginBottom: 4 }}>
              Starting Equation (Write this first in exam booklet):
            </div>
            <FormulaBlock latex={activeDer.startEq} katexReady={katexReady} />
          </div>

          {activeDer.steps.slice(0, revealedSteps).map((st, idx) => (
            <div key={idx} className="callout-box callout-derivation anim-fade-in">
              <div className="callout-title">{st.label}</div>
              <p><MathText text={st.content} katexReady={katexReady} /></p>
            </div>
          ))}

          {revealedSteps < activeDer.steps.length && showHint && (
            <div className="exam-tip-box" style={{ marginBottom: 12 }}>
              <strong style={{ color: 'var(--gold)' }}><Lightbulb size={14} style={{ verticalAlign: '-2px' }} /> Next-Step Hint:</strong>{' '}
              {activeDer.steps[revealedSteps].hint}
            </div>
          )}

          {revealedSteps >= activeDer.steps.length && (
            <div className="callout-box callout-example anim-fade-in">
              <div className="callout-title">Final Boxed Exam Result (Full Marks!)</div>
              <FormulaBlock latex={activeDer.finalBox} katexReady={katexReady} />
            </div>
          )}

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 14 }}>
            {revealedSteps < activeDer.steps.length ? (
              <>
                <button
                  className="pill-btn active"
                  onClick={() => {
                    setRevealedSteps((r) => r + 1);
                    setShowHint(false);
                  }}
                >
                  Reveal Step {revealedSteps + 1} of {activeDer.steps.length} →
                </button>
                <button className="pill-btn" onClick={() => setShowHint(true)}>
                  <Lightbulb size={14} /> Show Algebraic Hint
                </button>
                <button className="pill-btn" onClick={() => setRevealedSteps(activeDer.steps.length)}>
                  <Eye size={14} /> Reveal Full Proof
                </button>
              </>
            ) : (
              <button className="pill-btn" onClick={() => { setRevealedSteps(0); setShowHint(false); }}>
                <RotateCcw size={14} /> Practice This Proof Again
              </button>
            )}
          </div>
        </div>
      )}

      {/* ================= TAB 2: 11 CHANGED-NUMBERS NUMERICAL DRILL ================= */}
      {tab === 'numericals' && (
        <div className="topic-card">
          <div className="hero-eyebrow"><Calculator size={13} /> Infinite Burdwan-Style Randomized Numericals (2M–5M)</div>
          <h2 className="topic-title" style={{ marginBottom: 12 }}>Changed-Numbers Numerical Drill (11 Problem Types)</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 18 }}>
            {NUMERICAL_GENERATORS.map((g) => (
              <button
                key={g.id}
                className={`pill-btn ${selectedNumId === g.id ? 'active' : ''}`}
                onClick={() => {
                  setSelectedNumId(g.id);
                  setCurrentNum(g.generate());
                  setShowNumSol(false);
                }}
              >
                U{g.unit} · {g.label}
              </button>
            ))}
          </div>

          <div className="callout-box callout-definition">
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <span className="star-badge star-5">Unit {currentNum.unit} · {currentNum.marks}</span>
              <button
                className="pill-btn active"
                onClick={() => {
                  const gen = NUMERICAL_GENERATORS.find((x) => x.id === selectedNumId) || NUMERICAL_GENERATORS[0];
                  setCurrentNum(gen.generate());
                  setShowNumSol(false);
                }}
              >
                <RefreshCw size={14} /> Generate New Exam Numbers
              </button>
            </div>
            <h3 style={{ fontSize: '1.08rem', marginBottom: 8 }}>{currentNum.title}</h3>
            <p style={{ fontSize: '1.04rem' }}><MathText text={currentNum.problem} katexReady={katexReady} /></p>
          </div>

          <button className="pill-btn" style={{ marginTop: 8 }} onClick={() => setShowNumSol((v) => !v)}>
            <Eye size={14} /> {showNumSol ? 'Hide Step-by-Step Solution' : 'Reveal Full Unit-Checked Solution'}
          </button>

          {showNumSol && (
            <div className="callout-box callout-example anim-fade-in" style={{ marginTop: 12 }}>
              <div className="callout-title">Step-by-Step Full Marks Solution</div>
              {currentNum.steps.map((st, i) => (
                <p key={i}><strong>Step {i + 1}:</strong> <MathText text={st} katexReady={katexReady} /></p>
              ))}
              <FormulaBlock latex={currentNum.finalAnswer} katexReady={katexReady} />
            </div>
          )}
        </div>
      )}

      {/* ================= TAB 3: NIGHT-BEFORE-EXAM CRAM SHEET ================= */}
      {tab === 'cram' && (
        <div>
          <div className="hero-banner" style={{ borderLeft: '5px solid var(--gold)', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
            <div>
              <div className="hero-eyebrow"><Zap size={13} /> 2-Hour Pre-Exam Revision Master Sheet</div>
              <h2 style={{ fontSize: '1.5rem' }}>Night-Before CHEM7012 Cram Sheet (All Formulas + ★★★★★ Must-Dos)</h2>
            </div>
            <button className="pill-btn active" onClick={() => window.print()}>
              <Printer size={15} /> Print 2-Page Cheat Sheet PDF
            </button>
          </div>

          <div className="topic-card">
            <h3 style={{ fontSize: '1.15rem', marginBottom: 12, color: 'var(--accent)' }}>1. Complete 8-Unit Essential Formula Sheet</h3>
            <div className="formula-grid">
              {units.flatMap((u) =>
                u.topics.flatMap((t) =>
                  (t.formulas || []).map((f, idx) => (
                    <div className="formula-card" key={`${t.id}-${idx}`}>
                      <div className="formula-label">Unit {u.number} ({t.number}) · {f.label}</div>
                      <FormulaBlock latex={f.latex} katexReady={katexReady} />
                      {f.note && <div className="formula-note">{f.note}</div>}
                    </div>
                  ))
                )
              )}
            </div>
          </div>

          <div className="topic-card">
            <h3 style={{ fontSize: '1.15rem', marginBottom: 12, color: 'var(--gold)' }}>2. Top Repeated ★★★★★ Guaranteed Burdwan Questions (Memory Anchors)</h3>
            {units.flatMap((u) =>
              u.topics.flatMap((t) =>
                t.pyqs
                  .filter((p) => p.stars === 5 && p.repeatCount >= 2)
                  .map((p) => (
                    <div key={p.id} className="callout-box callout-note" style={{ marginBottom: 12 }}>
                      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 6, marginBottom: 5 }}>
                        <strong style={{ fontSize: '0.84rem', color: u.accent }}>
                          Unit {u.number} · {p.marks} · Repeated {p.repeatCount}× ({p.years.join(', ')})
                        </strong>
                        <button className="pill-btn" style={{ padding: '2px 9px', fontSize: '0.72rem' }} onClick={() => onNavigateUnit(u.id, t.id)}>
                          Full Answer →
                        </button>
                      </div>
                      <p style={{ fontWeight: 700 }}><MathText text={p.question} katexReady={katexReady} /></p>
                      <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                        <strong>Anchor:</strong> <MathText text={p.examTip || p.answerBlocks[0]} katexReady={katexReady} />
                      </p>
                    </div>
                  ))
              )
            )}
          </div>
        </div>
      )}

      {/* ================= TAB 4: MUST-DRAW EXAM DIAGRAM GALLERY ================= */}
      {tab === 'diagrams' && (
        <div className="topic-card">
          <div className="hero-eyebrow"><Layers size={13} /> Copy-to-Answer-Booklet Visual Reference</div>
          <h2 className="topic-title" style={{ marginBottom: 8 }}>All Must-Draw CHEM7012 Exam Diagrams &amp; Curves</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: 18 }}>
            Tap any diagram to zoom full-screen. Includes the special <strong>Glass Fertilizer pH &amp; Weight-Loss vs. Time</strong> exam graph (Unit 7 PYQ) alongside all cropped class-note curves!
          </p>

          {/* Special Exam Sketch for Unit 7 PYQ: Glass Fertilizer pH & Weight Loss vs Time */}
          <div className="anim-card" style={{ marginBottom: 20 }}>
            <div className="anim-head">
              <div>
                <span className="anim-badge">Unit 7 PYQ Sketch Reference (3.5M · u7-pyq-6)</span>
                <h4>Glass Fertilizer: Variation of Solution pH &amp; Cumulative Weight Loss with Time</h4>
              </div>
            </div>
            <div className="anim-stage">
              <svg viewBox="0 0 520 175" className="anim-svg" role="img" aria-label="Glass fertilizer pH and weight loss curves">
                {/* Left Plot: Weight Loss vs Time */}
                <line x1="35" y1="145" x2="235" y2="145" stroke="currentColor" strokeWidth="2" />
                <line x1="35" y1="20" x2="35" y2="145" stroke="currentColor" strokeWidth="2" />
                <path d="M 35 145 Q 85 88 225 45" fill="none" stroke="#4f46e5" strokeWidth="3" />
                <text x="135" y="164" textAnchor="middle" fontSize="10" fill="currentColor" fontWeight="700">Time (Days) →</text>
                <text x="135" y="34" textAnchor="middle" fontSize="10.5" fill="#4f46e5" fontWeight="800">(a) Weight Loss (%): Slow Controlled Dissolution</text>
                <text x="148" y="88" fontSize="9" fill="#4f46e5" fontWeight="700">Steady t^½ → Linear</text>

                {/* Right Plot: pH vs Time */}
                <line x1="285" y1="145" x2="495" y2="145" stroke="currentColor" strokeWidth="2" />
                <line x1="285" y1="20" x2="285" y2="145" stroke="currentColor" strokeWidth="2" />
                <line x1="285" y1="82" x2="495" y2="82" stroke="var(--border-strong)" strokeDasharray="4 4" />
                <text x="278" y="85" textAnchor="end" fontSize="9" fill="currentColor">7</text>
                <path d="M 285 82 Q 330 48 395 66 T 490 74" fill="none" stroke="#059669" strokeWidth="3" />
                <text x="390" y="164" textAnchor="middle" fontSize="10" fill="currentColor" fontWeight="700">Time (Days) →</text>
                <text x="390" y="34" textAnchor="middle" fontSize="10.5" fill="#059669" fontWeight="800">(b) Solution pH: Initial Rise (K⁺/H⁺) → Buffered</text>
              </svg>
            </div>
            <div className="anim-caption">
              <strong>4 Mandatory Exam Labels:</strong> (1) Initial sharp pH rise from rapid alkali-ion (K⁺/Na⁺) ↔ H⁺ exchange; (2) Gradual pH buffering by dissolved phosphate/silicate species near neutral soil pH (~6.5–7.5); (3) Controlled cumulative weight loss without sudden monsoon burst; (4) Clearly labelled Time (days) X-axis!
            </div>
          </div>

          <div className="figure-grid">
            {allFigures.map((item) => (
              <figure className="figure-card" key={item.fig.id} style={{ margin: 0 }}>
                <div className="figure-img-frame" onClick={() => onZoomFigure(item.fig)}>
                  <img src={item.fig.src} alt={item.fig.title} loading="lazy" />
                  <span className="zoom-chip"><ZoomIn size={12} /> Zoom</span>
                </div>
                <figcaption className="figure-meta">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                    <span className={`figure-badge ${item.fig.sourceType === 'cropped-note' ? 'badge-crop' : 'badge-web'}`}>
                      Unit {item.unitNum} · {item.fig.sourceLabel}
                    </span>
                    <button className="pill-btn" style={{ padding: '2px 8px', fontSize: '0.7rem' }} onClick={() => onNavigateUnit(item.unitId, item.topicId)}>
                      Topic →
                    </button>
                  </div>
                  <div style={{ fontWeight: 700, marginBottom: 3 }}>{item.fig.title}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>{item.fig.caption}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}

      {/* ================= TAB 5: 4-DECK SUBJECTIVE WRITTEN RECALL CARDS ================= */}
      {tab === 'recall' && currentCard && (
        <div className="topic-card">
          <div className="hero-eyebrow"><Flame size={13} /> Spaced-Repetition Subjective Recall (Zero MCQs!)</div>
          <h2 className="topic-title" style={{ marginBottom: 12 }}>4-Deck Written Exam Recall Cards ({filteredCards.length} Cards)</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
            {(
              [
                { id: 'all', lbl: 'All Decks' },
                { id: 'why', lbl: '2–3M "Why?" Reasons' },
                { id: 'formulas', lbl: 'Exact Formulas' },
                { id: 'differences', lbl: 'Compare Tables' },
                { id: 'reactions', lbl: 'Reactions & TGA' },
              ] as const
            ).map((d) => (
              <button
                key={d.id}
                className={`pill-btn ${deckFilter === d.id ? 'active' : ''}`}
                onClick={() => {
                  setDeckFilter(d.id);
                  setCardIdx(0);
                  setFlipped(false);
                }}
              >
                {d.lbl}
              </button>
            ))}
          </div>

          <div
            className="recall-flashcard"
            onClick={() => setFlipped((f) => !f)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === ' ' || e.key === 'Enter') setFlipped((f) => !f);
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <span className="star-badge star-4">
                Unit {currentCard.unit} · {currentCard.marks}
              </span>
              <span className="year-pill">
                Card {(cardIdx % filteredCards.length) + 1} / {filteredCards.length} · Tap to {flipped ? 'See Question' : 'Reveal Written Answer'}
              </span>
            </div>

            {!flipped ? (
              <div style={{ padding: '24px 8px', textAlign: 'center' }}>
                <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--accent)', textTransform: 'uppercase', marginBottom: 10 }}>
                  Recall Full Written Answer Before Flipping
                </div>
                <div style={{ fontSize: '1.22rem', fontWeight: 800, lineHeight: 1.45 }}>
                  <MathText text={currentCard.front} katexReady={katexReady} />
                </div>
              </div>
            ) : (
              <div className="anim-fade-in" style={{ padding: '12px 4px' }}>
                <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--emerald)', textTransform: 'uppercase', marginBottom: 8 }}>
                  Ideal Full-Marks Answer
                </div>
                <div className="theory-prose">
                  <p><MathText text={currentCard.back} katexReady={katexReady} /></p>
                </div>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginTop: 14 }}>
            <div style={{ display: 'flex', gap: 6 }}>
              <button
                className="pill-btn"
                style={{ borderColor: 'var(--rose)', color: 'var(--rose)' }}
                onClick={() => {
                  setCardRatings((p) => ({ ...p, [currentCard.id]: 'forgot' }));
                  setFlipped(false);
                  setCardIdx((i) => (i + 1) % filteredCards.length);
                }}
              >
                Forgot (Review Soon)
              </button>
              <button
                className="pill-btn"
                style={{ borderColor: 'var(--gold)', color: 'var(--gold)' }}
                onClick={() => {
                  setCardRatings((p) => ({ ...p, [currentCard.id]: 'shaky' }));
                  setFlipped(false);
                  setCardIdx((i) => (i + 1) % filteredCards.length);
                }}
              >
                Shaky
              </button>
              <button
                className="pill-btn"
                style={{ borderColor: 'var(--emerald)', color: 'var(--emerald)' }}
                onClick={() => {
                  setCardRatings((p) => ({ ...p, [currentCard.id]: 'solid' }));
                  setFlipped(false);
                  setCardIdx((i) => (i + 1) % filteredCards.length);
                }}
              >
                <CheckCircle2 size={14} /> Solid!
              </button>
            </div>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-soft)' }}>
              Solid Mastery: {Object.values(cardRatings).filter((v) => v === 'solid').length} / {SUBJECTIVE_RECALL_CARDS.length}
            </span>
          </div>
        </div>
      )}

      {/* ================= TAB 6: MY STUDY NOTEBOOK, CONSTANTS, AUDIO, POMODORO & BACKUP ================= */}
      {tab === 'notebook' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Row 1: Exam Countdown + Pomodoro + Audio Read-Aloud + JSON Sync */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
            <div className="topic-card" style={{ marginBottom: 0 }}>
              <h3 style={{ fontSize: '1.04rem', display: 'flex', alignItems: 'center', gap: 7, marginBottom: 10 }}>
                <CalendarClock size={18} color="var(--accent)" /> Exam Date Countdown &amp; Pomodoro
              </h3>
              <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 700, marginBottom: 6 }}>
                Set Your CHEM7012 Exam Date:
                <input
                  type="date"
                  value={examDate}
                  onChange={(e) => onSetExamDate(e.target.value)}
                  className="exam-date-input"
                />
              </label>
              <div style={{ marginTop: 14, paddingTop: 12, borderTop: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '1.35rem', fontWeight: 800, color: 'var(--accent)' }}>
                  <Timer size={18} style={{ verticalAlign: '-3px' }} /> {String(Math.floor(pomoSecs / 60)).padStart(2, '0')}:{String(pomoSecs % 60).padStart(2, '0')}
                </span>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button className="pill-btn active" onClick={() => setPomoActive((a) => !a)}>
                    {pomoActive ? <Pause size={13} /> : <Play size={13} />} {pomoActive ? 'Pause' : 'Start 25m'}
                  </button>
                  <button className="pill-btn" onClick={() => { setPomoActive(false); setPomoSecs(25 * 60); }}>
                    <RotateCcw size={13} />
                  </button>
                </div>
              </div>
            </div>

            <div className="topic-card" style={{ marginBottom: 0 }}>
              <h3 style={{ fontSize: '1.04rem', display: 'flex', alignItems: 'center', gap: 7, marginBottom: 10 }}>
                <Volume2 size={18} color="var(--emerald)" /> Audio Read-Aloud (Offline Voice Revision)
              </h3>
              <select
                value={speechUnitId}
                onChange={(e) => setSpeechUnitId(e.target.value)}
                className="filter-select"
                style={{ width: '100%', marginLeft: 0, marginBottom: 10 }}
              >
                {units.map((u) => (
                  <option key={u.id} value={u.id}>Unit {u.number}: {u.shortTitle}</option>
                ))}
              </select>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
                {!speaking ? (
                  <button className="pill-btn active" onClick={startReadAloud}>
                    <Play size={14} /> Listen to Unit Notes
                  </button>
                ) : (
                  <button className="pill-btn" style={{ borderColor: 'var(--rose)', color: 'var(--rose)' }} onClick={stopReadAloud}>
                    <VolumeX size={14} /> Stop Audio
                  </button>
                )}
                {[0.85, 1.0, 1.25, 1.5].map((r) => (
                  <button key={r} className={`pill-btn ${speechRate === r ? 'active' : ''}`} onClick={() => setSpeechRate(r)}>
                    {r}×
                  </button>
                ))}
              </div>
            </div>

            <div className="topic-card" style={{ marginBottom: 0 }}>
              <h3 style={{ fontSize: '1.04rem', display: 'flex', alignItems: 'center', gap: 7, marginBottom: 10 }}>
                <Download size={18} color="var(--gold)" /> Backup &amp; Sync Study Data (Phone ↔ Laptop)
              </h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', margin: '0 0 12px' }}>
                Saved right now: <strong>{annotationCount}</strong> Pencil marks · <strong>{Object.keys(bookmarks).length}</strong> Bookmarks · <strong>{Object.values(stickyNotes).filter(Boolean).length}</strong> Sticky Notes.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <button className="pill-btn active" onClick={onExportBackup}>
                  <Download size={14} /> Export JSON Backup
                </button>
                <label className="pill-btn" style={{ cursor: 'pointer' }}>
                  <Upload size={14} /> Import Backup
                  <input
                    type="file"
                    accept="application/json"
                    style={{ display: 'none' }}
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) onImportBackup(f);
                      e.target.value = '';
                    }}
                  />
                </label>
              </div>
            </div>
          </div>

          {/* Row 2: Bookmarks & Personal Margin Sticky Notes */}
          <div className="topic-card" style={{ marginBottom: 0 }}>
            <h3 style={{ fontSize: '1.08rem', display: 'flex', alignItems: 'center', gap: 7, marginBottom: 10 }}>
              <Bookmark size={18} color="var(--rose)" /> My Flagged Doubts, Bookmarks &amp; Personal Sticky Notes
            </h3>
            {Object.keys(bookmarks).length === 0 && Object.values(stickyNotes).filter(Boolean).length === 0 ? (
              <p style={{ color: 'var(--text-soft)', fontSize: '0.92rem' }}>
                No flagged items yet! Tap <strong>Revise</strong>, <strong>Doubt</strong>, or <strong>My Note</strong> on any topic or PYQ card inside any Unit to collect them here automatically.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {Array.from(new Set([...Object.keys(bookmarks), ...Object.keys(stickyNotes).filter((k) => stickyNotes[k])])).map((itemId) => (
                  <div key={itemId} className="callout-box callout-note" style={{ margin: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                      <strong style={{ fontSize: '0.86rem' }}>
                        {bookmarks[itemId] === 'doubt' ? '❓ Doubt Flag' : bookmarks[itemId] === 'revise' ? '🔖 Revise Flag' : '📝 Personal Note'} · <code>{itemId}</code>
                      </strong>
                      {bookmarks[itemId] && (
                        <button className="pill-btn" onClick={() => onToggleBookmark(itemId, bookmarks[itemId])}>
                          Clear Flag
                        </button>
                      )}
                    </div>
                    <textarea
                      className="exam-textarea"
                      rows={2}
                      value={stickyNotes[itemId] || ''}
                      onChange={(e) => onUpdateSticky(itemId, e.target.value)}
                      placeholder="Write your personal memory trick or doubt..."
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Row 3: CHEM7012 Physical Constants & Formula Weights Quick Card */}
          <div className="topic-card" style={{ marginBottom: 0 }}>
            <h3 style={{ fontSize: '1.08rem', marginBottom: 10 }}>CHEM7012 Physical Constants, Conversions &amp; Molar Masses Card</h3>
            <div className="table-wrap">
              <table className="study-table">
                <thead>
                  <tr>
                    <th>Constant / Parameter</th>
                    <th>Exact Exam Value</th>
                    <th>Where Used in CHEM7012</th>
                  </tr>
                </thead>
                <tbody>
                  {CHEM_CONSTANTS.map((c) => (
                    <tr key={c.name}>
                      <td><strong>{c.name}</strong></td>
                      <td><code>{c.val}</code></td>
                      <td>{c.use}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
