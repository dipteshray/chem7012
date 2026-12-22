import React, { useState } from 'react';
import {
  Bookmark,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  CheckCircle2,
  ClipboardCheck,
  HelpCircle,
  Sparkles,
  StickyNote,
  ZoomIn,
} from 'lucide-react';
import { FigureAsset, PyqItem, StarRating } from '../types';
import { MathText } from './MathText';
import { getQuestionCategory, getRubricBlueprint } from '../utils/studyData';

export const StarBadge: React.FC<{ stars: StarRating; prefix?: string }> = ({ stars, prefix }) => {
  const filled = '★'.repeat(stars) + '☆'.repeat(5 - stars);
  const cls = stars === 5 ? 'star-5' : stars === 4 ? 'star-4' : 'star-3';
  const label = stars === 5 ? 'Must-Do' : stars === 4 ? 'High Priority' : 'Core';
  return (
    <span className={`star-badge ${cls}`} title={`${stars}/5 Exam Importance`}>
      <span>{filled}</span>
      <span>{prefix ? `${prefix} · ${label}` : label}</span>
    </span>
  );
};

export const PyqCard: React.FC<{
  pyq: PyqItem;
  solved: boolean;
  onToggleSolved: (id: string) => void;
  onZoomFigure?: (fig: FigureAsset) => void;
  bookmark?: 'revise' | 'doubt';
  onToggleBookmark?: (id: string, kind: 'revise' | 'doubt') => void;
  stickyNote?: string;
  onUpdateSticky?: (id: string, text: string) => void;
  katexReady: boolean;
  defaultExpanded?: boolean;
}> = ({
  pyq,
  solved,
  onToggleSolved,
  onZoomFigure,
  bookmark,
  onToggleBookmark,
  stickyNote = '',
  onUpdateSticky,
  katexReady,
  defaultExpanded = true,
}) => {
  const [open, setOpen] = useState(defaultExpanded);
  const [blurred, setBlurred] = useState(false);
  const [showRubric, setShowRubric] = useState(false);
  const [showNote, setShowNote] = useState(false);

  const cat = getQuestionCategory(pyq);
  const rubric = getRubricBlueprint(pyq);

  return (
    <div className="pyq-card" id={`pyq-${pyq.id}`}>
      <button className="pyq-head" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10, width: '100%' }}>
          <div className="pyq-tags">
            <StarBadge stars={pyq.stars} />
            {pyq.isModelExpected ? (
              <span className="model-pill">MODEL EXPECTED (MSCH202)</span>
            ) : (
              <>
                {pyq.repeatCount >= 2 && (
                  <span className="repeat-pill">Repeated {pyq.repeatCount}× in 2020–24!</span>
                )}
                {pyq.years.map((y) => (
                  <span className="year-pill" key={y}>{y}</span>
                ))}
              </>
            )}
            <span className="year-pill">{pyq.marks}</span>
            <span className="year-pill" style={{ textTransform: 'capitalize' }}>{cat}</span>
          </div>
          <span style={{ color: 'var(--text-soft)', flexShrink: 0, marginTop: 2 }}>
            {open ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </span>
        </div>
        <div className="pyq-question-text">
          <MathText text={pyq.question} katexReady={katexReady} />
        </div>
      </button>

      {open && (
        <div className="pyq-body">
          <div className="pyq-body-bar">
            <span className="pyq-answer-label">
              Exam-Ready Solved Answer ({pyq.marks} · ~{rubric.timeMinutes} min)
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              <button className={`pill-btn ${showRubric ? 'active' : ''}`} onClick={() => setShowRubric((v) => !v)}>
                <ClipboardCheck size={14} /> Rubric
              </button>
              <button className="pill-btn" onClick={() => setBlurred((b) => !b)}>
                {blurred ? <Eye size={14} /> : <EyeOff size={14} />}
                {blurred ? 'Reveal' : 'Blur Test'}
              </button>
              {onToggleBookmark && (
                <>
                  <button
                    className={`pill-btn ${bookmark === 'revise' ? 'active' : ''}`}
                    onClick={() => onToggleBookmark(pyq.id, 'revise')}
                    title="Flag for pre-exam revision"
                  >
                    <Bookmark size={14} /> {bookmark === 'revise' ? 'Saved' : 'Revise'}
                  </button>
                  <button
                    className={`pill-btn ${bookmark === 'doubt' ? 'active' : ''}`}
                    onClick={() => onToggleBookmark(pyq.id, 'doubt')}
                    title="Flag as Doubt"
                  >
                    <HelpCircle size={14} /> Doubt
                  </button>
                </>
              )}
              {onUpdateSticky && (
                <button className={`pill-btn ${showNote || stickyNote ? 'active' : ''}`} onClick={() => setShowNote((v) => !v)}>
                  <StickyNote size={14} /> Note
                </button>
              )}
              <button className={`pill-btn ${solved ? 'active' : ''}`} onClick={() => onToggleSolved(pyq.id)}>
                <CheckCircle2 size={14} />
                {solved ? 'Practiced ✓' : 'Mark Practiced'}
              </button>
            </div>
          </div>

          {showRubric && (
            <div className="callout-box callout-definition anim-fade-in" style={{ marginTop: 4, marginBottom: 12 }}>
              <div className="callout-title">
                Examiner’s Marking-Scheme Blueprint · Target: {rubric.targetLength} (~{rubric.timeMinutes} min)
              </div>
              <ul style={{ margin: 0, paddingLeft: 18 }}>
                {rubric.checklist.map((item, idx) => (
                  <li key={idx} style={{ fontSize: '0.88rem', marginBottom: 4 }}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {showNote && onUpdateSticky && (
            <div style={{ marginBottom: 12 }}>
              <textarea
                className="exam-textarea"
                rows={2}
                value={stickyNote}
                onChange={(e) => onUpdateSticky(pyq.id, e.target.value)}
                placeholder="Add your personal sticky note, Bengali/Hindi trick, or classroom reminder for this PYQ (auto-saved)..."
              />
            </div>
          )}

          <div className={blurred ? 'pyq-answer-blur' : ''}>
            <div className="theory-prose" data-annotatable={`pyq-ans-${pyq.id}`}>
              {pyq.answerBlocks.map((blk, i) => (
                <p key={i}>
                  <MathText text={blk} katexReady={katexReady} />
                </p>
              ))}
            </div>

            {pyq.figure && (
              <figure className="figure-card pyq-embedded-fig" style={{ margin: '14px 0 10px' }}>
                <div
                  className="figure-img-frame"
                  onClick={() => onZoomFigure?.(pyq.figure!)}
                  title="Tap to zoom diagram full-screen"
                >
                  <img src={pyq.figure.src} alt={pyq.figure.title} loading="lazy" />
                  <span className="zoom-chip"><ZoomIn size={12} /> Tap to Zoom</span>
                </div>
                <figcaption className="figure-meta">
                  <span className={`figure-badge ${pyq.figure.sourceType === 'cropped-note' ? 'badge-crop' : 'badge-web'}`}>
                    {pyq.figure.sourceLabel}
                  </span>
                  <div style={{ fontWeight: 700, marginBottom: 2 }}>{pyq.figure.title}</div>
                  <div style={{ color: 'var(--text-muted)', lineHeight: 1.45 }}>{pyq.figure.caption}</div>
                </figcaption>
              </figure>
            )}

            {pyq.examTip && (
              <div className="exam-tip-box">
                <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: 'var(--gold)' }}>
                  <Sparkles size={15} /> Burdwan Exam Scoring Tip:
                </strong>{' '}
                <MathText text={pyq.examTip} katexReady={katexReady} />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
