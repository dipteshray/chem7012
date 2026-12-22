import React, { useEffect, useRef, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Clock,
  FileText,
  Image as ImageIcon,
  Loader2,
  Play,
  RotateCcw,
  Sparkles,
  Trash2,
  Upload,
  AlertTriangle,
  Eye,
} from 'lucide-react';
import { UnitData } from '../types';
import { MathText } from './MathText';
import { buildFullSyllabusMap, serializeUnitFullContent } from '../utils/siteContext';
import { getPrimaryMarks, getQuestionCategory, getRubricBlueprint } from '../utils/studyData';

interface ExamQuestion {
  id: string;
  group: string;
  unitNumber: number;
  marks: number;
  type: string;
  question: string;
  rubric: string[];
  modelAnswer: string;
}

interface ExamPaper {
  title: string;
  totalMarks: number;
  durationMinutes: number;
  questions: ExamQuestion[];
  source: 'pyq' | 'ai';
}

interface UploadedSheet {
  id: string;
  name: string;
  dataUrl: string;
  sizeKb: number;
}

interface GradeReport {
  totalAwarded: number;
  totalPossible: number;
  percentage: number;
  grade: string;
  overallVerdict: string;
  perQuestion: {
    id: string;
    awarded: number;
    maxMarks: number;
    status: string;
    strengths: string[];
    missingPoints: string[];
    examinerFeedback: string;
  }[];
  weakTopicsToRevise: string[];
}

// Compress an uploaded image File to crisp readable JPEG (<220 KB) for 4 MB API safety
async function compressImageFile(file: File, maxDim = 1350): Promise<UploadedSheet> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file'));
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) return reject(new Error('Canvas unavailable'));
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
        resolve({
          id: `img_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          name: file.name,
          dataUrl,
          sizeKb: Math.round((dataUrl.length * 0.75) / 1024),
        });
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

// Dynamically load pdf.js from CDN to render every page of a multi-page handwritten PDF + extract text
async function loadPdfJs(): Promise<any> {
  const w = window as any;
  if (w.pdfjsLib) return w.pdfjsLib;
  await new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
    script.crossOrigin = 'anonymous';
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Could not load PDF renderer library'));
    document.head.appendChild(script);
  });
  const pdfjsLib = (window as any).pdfjsLib;
  pdfjsLib.GlobalWorkerOptions.workerSrc =
    'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  return pdfjsLib;
}

async function renderPdfToSheets(file: File): Promise<{ sheets: UploadedSheet[]; extractedText: string }> {
  const pdfjsLib = await loadPdfJs();
  const buf = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: buf }).promise;
  const maxPages = Math.min(pdf.numPages, 12);
  const sheets: UploadedSheet[] = [];
  const textChunks: string[] = [];

  for (let p = 1; p <= maxPages; p++) {
    const page = await pdf.getPage(p);
    // Extract embedded text layer (if any)
    try {
      const tc = await page.getTextContent();
      const pageTxt = tc.items.map((it: any) => it.str).join(' ').trim();
      if (pageTxt) textChunks.push(`[PDF Page ${p}]: ${pageTxt}`);
    } catch {
      // ignore
    }
    const viewport = page.getViewport({ scale: 1.55 });
    const canvas = document.createElement('canvas');
    const maxDim = 1350;
    const scaleDown = Math.min(1, maxDim / Math.max(viewport.width, viewport.height));
    canvas.width = Math.round(viewport.width * scaleDown);
    canvas.height = Math.round(viewport.height * scaleDown);
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    const renderVp = page.getViewport({ scale: 1.55 * scaleDown });
    await page.render({ canvasContext: ctx, viewport: renderVp }).promise;
    const dataUrl = canvas.toDataURL('image/jpeg', 0.78);
    sheets.push({
      id: `pdf_${Date.now()}_p${p}`,
      name: `${file.name} · Page ${p}/${pdf.numPages}`,
      dataUrl,
      sizeKb: Math.round((dataUrl.length * 0.75) / 1024),
    });
  }

  return { sheets, extractedText: textChunks.join('\n') };
}

// Build a realistic Burdwan University Written Exam Paper directly from your 55 PYQs (100% offline!)
function buildOfflineBurdwanPaper(units: UnitData[], preset: '25' | '50' | '75', unitScope: string): ExamPaper {
  const pool: ExamQuestion[] = [];
  for (const u of units) {
    if (unitScope !== 'all' && u.id !== unitScope) continue;
    for (const t of u.topics) {
      for (const p of t.pyqs) {
        const m = Math.round(getPrimaryMarks(p.marks));
        const bp = getRubricBlueprint(p);
        pool.push({
          id: p.id,
          group:
            m <= 3
              ? 'Group A · Short Questions (2–3 Marks)'
              : m <= 5
              ? 'Group B · Derivations, Numericals & Curves (4–5 Marks)'
              : 'Group C · Multi-Part Long Questions (6–10 Marks)',
          unitNumber: u.number,
          marks: m,
          type: getQuestionCategory(p),
          question: p.question,
          rubric: bp.checklist,
          modelAnswer: p.answerBlocks.join('\n\n'),
        });
      }
    }
  }

  const shuffle = <T,>(arr: T[]) => [...arr].sort(() => Math.random() - 0.5);
  const shorts = shuffle(pool.filter((q) => q.marks <= 3));
  const mediums = shuffle(pool.filter((q) => q.marks >= 4 && q.marks <= 5));
  const longs = shuffle(pool.filter((q) => q.marks >= 6));

  const target = Number(preset);
  const chosen: ExamQuestion[] = [];
  let sum = 0;

  // Pick structured Group A + Group B + Group C
  const wantShort = preset === '25' ? 3 : preset === '50' ? 5 : 6;
  const wantMed = preset === '25' ? 3 : preset === '50' ? 5 : 7;
  const wantLong = preset === '25' ? 0 : preset === '50' ? 2 : 3;

  for (const q of shorts.slice(0, wantShort)) {
    if (sum + q.marks <= target) {
      chosen.push(q);
      sum += q.marks;
    }
  }
  for (const q of mediums.slice(0, wantMed)) {
    if (sum + q.marks <= target) {
      chosen.push(q);
      sum += q.marks;
    }
  }
  for (const q of longs.slice(0, wantLong)) {
    if (sum + q.marks <= target) {
      chosen.push(q);
      sum += q.marks;
    }
  }
  // Fill remainder cleanly if under target
  for (const q of shuffle(pool)) {
    if (sum >= target - 2) break;
    if (!chosen.some((c) => c.id === q.id) && sum + q.marks <= target + 2) {
      chosen.push(q);
      sum += q.marks;
    }
  }

  const order = { 'Group A': 1, 'Group B': 2, 'Group C': 3 };
  chosen.sort((a, b) => {
    const ka = a.group.slice(0, 7) as keyof typeof order;
    const kb = b.group.slice(0, 7) as keyof typeof order;
    return (order[ka] || 2) - (order[kb] || 2);
  });

  const scopeName =
    unitScope === 'all'
      ? 'Full Syllabus (All 8 Units)'
      : `Unit ${units.find((u) => u.id === unitScope)?.number || ''}`;

  return {
    title: `Burdwan Univ. CHEM7012 Written Exam (${sum}M · ${scopeName})`,
    totalMarks: sum,
    durationMinutes: preset === '25' ? 45 : preset === '50' ? 120 : 180,
    questions: chosen,
    source: 'pyq',
  };
}

export const AiExamCenter: React.FC<{
  units: UnitData[];
  katexReady: boolean;
}> = ({ units, katexReady }) => {
  const [preset, setPreset] = useState<'25' | '50' | '75'>('50');
  const [unitScope, setUnitScope] = useState<string>('all');
  const [paper, setPaper] = useState<ExamPaper | null>(null);
  const [generating, setGenerating] = useState(false);
  const [genError, setGenError] = useState('');
  const [busySeconds, setBusySeconds] = useState(0);
  const abortRef = useRef<AbortController | null>(null);

  // Exam timer
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);

  // Student Submissions (Typed + Per-Question Images + All-at-Once Global Sheets / PDF)
  const [typedAnswers, setTypedAnswers] = useState<Record<string, string>>({});
  const [perQuestionSheets, setPerQuestionSheets] = useState<Record<string, UploadedSheet[]>>({});
  const [globalSheets, setGlobalSheets] = useState<UploadedSheet[]>([]);
  const [pdfText, setPdfText] = useState('');
  const [uploadingNote, setUploadingNote] = useState('');

  // Grading state
  const [grading, setGrading] = useState(false);
  const [gradeError, setGradeError] = useState('');
  const [report, setReport] = useState<GradeReport | null>(null);
  const [selfScores, setSelfScores] = useState<Record<string, number>>({});
  const [showSelfMode, setShowSelfMode] = useState(false);

  useEffect(() => {
    if (!generating && !grading) { setBusySeconds(0); return; }
    const id = window.setInterval(() => setBusySeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [generating, grading]);

  const fetchWithTimeout = async (url: string, body: unknown, timeoutMs = 240000) => {
    const controller = new AbortController();
    abortRef.current = controller;
    const timer = window.setTimeout(() => controller.abort(), timeoutMs);
    try {
      return await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify(body),
      });
    } finally {
      window.clearTimeout(timer);
      abortRef.current = null;
    }
  };

  useEffect(() => {
    if (!timerRunning || secondsLeft <= 0) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => (s <= 1 ? 0 : s - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, secondsLeft]);

  const startPaper = (nextPaper: ExamPaper) => {
    setPaper(nextPaper);
    setTypedAnswers({});
    setPerQuestionSheets({});
    setGlobalSheets([]);
    setPdfText('');
    setReport(null);
    setGradeError('');
    setSelfScores({});
    setShowSelfMode(false);
    setSecondsLeft(nextPaper.durationMinutes * 60);
    setTimerRunning(true);
  };

  const handleStartOfflinePyq = () => {
    setGenError('');
    startPaper(buildOfflineBurdwanPaper(units, preset, unitScope));
  };

  const handleGenerateAiExam = async () => {
    setGenerating(true);
    setGenError('');
    try {
      const selectedUnit = units.find((u) => u.id === unitScope);
      const syllabusContext = selectedUnit
        ? serializeUnitFullContent(selectedUnit)
        : buildFullSyllabusMap(units);

      const res = await fetchWithTimeout('/api/exam', {
        totalMarks: Number(preset),
        scopeLabel: selectedUnit
          ? `Unit ${selectedUnit.number}: ${selectedUnit.title}`
          : 'All 8 Units (Full CHEM7012 Syllabus)',
        syllabusContext,
        difficulty: 'University of Burdwan B.Sc. NEP Sem VII Written Exam (2M, 3M, 4M, 5M, 8M, 10M)',
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.paper || !Array.isArray(data.paper.questions)) {
        setGenError(
          data.error ||
            'AI Exam Generator needs Cloudflare Pages deployment with HMS_API_KEY secret. You can use "Start Burdwan PYQ Paper" right now!'
        );
      } else {
        startPaper({
          title: data.paper.title || `AI CHEM7012 Written Exam (${preset}M)`,
          totalMarks: Number(data.paper.totalMarks) || Number(preset),
          durationMinutes: Number(data.paper.durationMinutes) || (preset === '25' ? 45 : preset === '50' ? 120 : 180),
          questions: data.paper.questions,
          source: 'ai',
        });
      }
    } catch (err) {
      setGenError(
        err instanceof DOMException && err.name === 'AbortError'
          ? 'Paper generation was cancelled or took too long. Try a 25M paper, or start the instant offline PYQ paper below.'
          : 'Could not reach the AI examiner. Use "Start Real Burdwan PYQ Paper" anytime offline!'
      );
    } finally {
      setGenerating(false);
    }
  };

  const handleGlobalUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploadingNote('Processing & optimizing answer sheets...');
    try {
      const added: UploadedSheet[] = [];
      let combinedPdfTxt = pdfText;
      for (const f of files) {
        if (f.type === 'application/pdf' || f.name.toLowerCase().endsWith('.pdf')) {
          const { sheets, extractedText } = await renderPdfToSheets(f);
          added.push(...sheets);
          if (extractedText) combinedPdfTxt += '\n' + extractedText;
        } else if (f.type.startsWith('image/')) {
          added.push(await compressImageFile(f));
        }
      }
      setGlobalSheets((prev) => [...prev, ...added].slice(0, 14));
      setPdfText(combinedPdfTxt.trim());
    } catch (err: any) {
      setGradeError(err?.message || 'Could not process uploaded file.');
    } finally {
      setUploadingNote('');
      e.target.value = '';
    }
  };

  const handlePerQuestionUpload = async (qId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploadingNote(`Compressing photos for question...`);
    try {
      const added: UploadedSheet[] = [];
      for (const f of files) {
        if (f.type.startsWith('image/')) {
          added.push(await compressImageFile(f));
        }
      }
      setPerQuestionSheets((prev) => ({
        ...prev,
        [qId]: [...(prev[qId] || []), ...added].slice(0, 4),
      }));
    } catch {
      setGradeError('Could not process image upload.');
    } finally {
      setUploadingNote('');
      e.target.value = '';
    }
  };

  const handleSubmitForAiGrading = async () => {
    if (!paper) return;
    setGrading(true);
    setGradeError('');
    setTimerRunning(false);
    try {
      const res = await fetchWithTimeout('/api/grade', {
        questions: paper.questions,
        typedAnswers,
        globalSheets,
        perQuestionSheets,
        pdfExtractedText: pdfText,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.report) {
        setGradeError(
          data.error ||
            'AI grading failed. Make sure HMS_API_KEY is configured in Cloudflare Secrets, or use Instant Self-Grading below!'
        );
      } else {
        setReport(data.report);
      }
    } catch (err) {
      setGradeError(
        err instanceof DOMException && err.name === 'AbortError'
          ? 'Grading was cancelled or took too long. Your answers are safe — retry, or self-grade below.'
          : 'Could not reach the AI examiner. You can still reveal all model answers and self-grade below!'
      );
    } finally {
      setGrading(false);
    }
  };

  const fmtClock = (s: number) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return `${h > 0 ? `${h}:` : ''}${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };

  const totalUploadKb =
    globalSheets.reduce((a, b) => a + b.sizeKb, 0) +
    Object.values(perQuestionSheets)
      .flat()
      .reduce((a, b) => a + b.sizeKb, 0);

  const selfAwardedTotal = Object.values(selfScores).reduce((a, b) => a + b, 0);

  return (
    <div className="exam-center">
      <section className="hero-banner" style={{ borderLeft: '5px solid #9c2b3f', marginBottom: 22 }}>
        <div className="hero-eyebrow"><Award size={13} /> Burdwan University Written Exam Simulator &amp; AI Examiner</div>
        <h1 style={{ fontSize: 'clamp(1.42rem, 2.6vw, 2rem)' }}>
          CHEM7012 Written Exam Hall (2M / 3M / 4M / 5M / 8M / 10M) — Typed, Photo &amp; PDF AI Grading
        </h1>
        <p style={{ margin: '8px 0 0', color: 'var(--text-muted)', fontSize: '0.96rem', lineHeight: 1.65 }}>
          <strong>Zero MCQs!</strong> Practice authentic University of Burdwan subjective question papers with live exam timing. Write on real notebook pages, snap photos or upload a <strong>multi-page PDF of your whole answer script</strong> (or type answers directly), and let the AI Examiner grade every question at once against exact Burdwan marking schemes!
        </p>
      </section>

      {/* Exam Paper Configuration Bar */}
      {!paper && (
        <div className="topic-card">
          <h2 className="topic-title" style={{ marginBottom: 14 }}>Configure Your Written Question Paper</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14, marginBottom: 18 }}>
            <div className="formula-card">
              <div className="formula-label">1. Exam Paper Format &amp; Marks</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
                {(
                  [
                    { id: '25', lbl: 'Quick 25M (45 min)' },
                    { id: '50', lbl: 'Standard 50M (2 hrs)' },
                    { id: '75', lbl: 'Full Sem 75M (3 hrs)' },
                  ] as const
                ).map((p) => (
                  <button
                    key={p.id}
                    className={`pill-btn ${preset === p.id ? 'active' : ''}`}
                    onClick={() => setPreset(p.id)}
                  >
                    {p.lbl}
                  </button>
                ))}
              </div>
            </div>

            <div className="formula-card">
              <div className="formula-label">2. Syllabus Unit Scope</div>
              <select
                value={unitScope}
                onChange={(e) => setUnitScope(e.target.value)}
                className="filter-select"
                style={{ width: '100%', marginTop: 8, marginLeft: 0 }}
              >
                <option value="all">Full CHEM7012 Syllabus (All 8 Units)</option>
                {units.map((u) => (
                  <option key={u.id} value={u.id}>
                    Unit {u.number}: {u.shortTitle} ({u.hours}h)
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button className="pill-btn active" style={{ padding: '11px 20px', fontSize: '0.92rem' }} onClick={handleGenerateAiExam} disabled={generating}>
              {generating ? <Loader2 size={16} className="spin" /> : <Sparkles size={16} />}
              {generating ? `AI examiner drafting paper… ${busySeconds}s` : 'Generate Fresh Paper with AI'}
            </button>
            {generating && (
              <button className="icon-btn" style={{ padding: '11px 18px' }} onClick={() => abortRef.current?.abort()}>
                Cancel
              </button>
            )}
            <button className="icon-btn" style={{ padding: '11px 18px' }} onClick={handleStartOfflinePyq}>
              <Play size={16} color="var(--emerald)" /> Start Real Burdwan PYQ Paper (Works Offline!)
            </button>
          </div>

          {genError && (
            <div className="callout-box callout-note" style={{ marginTop: 14 }}>
              <div className="callout-title">AI Exam Notice</div>
              <p>{genError}</p>
            </div>
          )}
        </div>
      )}

      {/* Active Written Exam Hall */}
      {paper && (
        <>
          {/* Sticky Exam Header Bar */}
          <div className="exam-sticky-bar">
            <div>
              <div style={{ fontWeight: 800, fontSize: '0.96rem' }}>{paper.title}</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-soft)' }}>
                {paper.questions.length} Written Questions · Total {paper.totalMarks} Marks · {paper.source === 'ai' ? 'AI Generated Paper' : 'Burdwan PYQ Bank'}
              </div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
              <span className="exam-clock-pill">
                <Clock size={15} /> {fmtClock(secondsLeft)}
              </span>
              <button className="pill-btn" onClick={() => setTimerRunning((r) => !r)}>
                {timerRunning ? 'Pause Clock' : 'Resume Clock'}
              </button>
              <button className="pill-btn" onClick={() => setPaper(null)}>
                <RotateCcw size={14} /> New Paper
              </button>
            </div>
          </div>

          {/* All-at-Once Multi-Page PDF / Photo Answer Sheet Upload Box */}
          <div className="topic-card" style={{ borderColor: 'var(--accent)', background: 'var(--bg-elevated)' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
              <div>
                <h3 style={{ fontSize: '1.05rem', display: 'flex', alignItems: 'center', gap: 7 }}>
                  <Upload size={18} color="var(--accent)" /> Upload Entire Handwritten Answer Script (Multi-Page PDF or Photos)
                </h3>
                <p style={{ margin: '4px 0 0', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                  Write Q1, Q2, Q3… clearly on paper, snap photos or export a single PDF, and upload here to grade <strong>all pages at once</strong> (auto-compressed under 4 MB API limit; total uploaded: <strong>{totalUploadKb} KB</strong>).
                </p>
              </div>
              <label className="pill-btn active" style={{ cursor: 'pointer', padding: '9px 16px' }}>
                <FileText size={15} /> Upload PDF / All Sheet Photos
                <input
                  type="file"
                  accept="application/pdf,image/*"
                  multiple
                  onChange={handleGlobalUpload}
                  style={{ display: 'none' }}
                />
              </label>
            </div>

            {uploadingNote && <div style={{ marginTop: 10, fontSize: '0.84rem', color: 'var(--accent)', fontWeight: 700 }}>{uploadingNote}</div>}

            {globalSheets.length > 0 && (
              <div className="sheet-thumb-grid">
                {globalSheets.map((s) => (
                  <div key={s.id} className="sheet-thumb">
                    <img src={s.dataUrl} alt={s.name} />
                    <div className="sheet-thumb-meta">
                      <span>{s.name} ({s.sizeKb} KB)</span>
                      <button
                        className="pencil-mini-btn"
                        onClick={() => setGlobalSheets((prev) => prev.filter((x) => x.id !== s.id))}
                        aria-label="Remove page"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* All Written Questions (Group A / B / C) */}
          {paper.questions.map((q, idx) => {
            const qImgs = perQuestionSheets[q.id] || [];
            const graded = report?.perQuestion?.find((g) => g.id === q.id);
            return (
              <article className="topic-card" key={q.id} style={{ padding: '22px 24px', marginBottom: 18 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
                    <span className="star-badge star-4">Q{idx + 1} · {q.marks} Marks</span>
                    <span className="year-pill">{q.group}</span>
                    <span className="year-pill">Unit {q.unitNumber}</span>
                  </div>
                  {graded && (
                    <span
                      className={`star-badge ${
                        graded.status === 'full' ? 'star-3' : graded.status === 'partial' ? 'star-5' : 'star-4'
                      }`}
                    >
                      AI Awarded: {graded.awarded} / {graded.maxMarks} Marks
                    </span>
                  )}
                </div>

                <div className="pyq-question-text" style={{ marginBottom: 12 }}>
                  <MathText text={q.question} katexReady={katexReady} />
                </div>

                {/* Typed Answer Box + Per-Question Photo Upload */}
                <textarea
                  className="exam-textarea"
                  rows={4}
                  value={typedAnswers[q.id] || ''}
                  onChange={(e) => setTypedAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                  placeholder={`Type your written answer for Q${idx + 1} here (optional if you uploaded handwritten sheet photos/PDF above)...`}
                />

                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginTop: 10 }}>
                  <label className="pill-btn" style={{ cursor: 'pointer' }}>
                    <ImageIcon size={14} /> Attach Photo for Q{idx + 1} ({qImgs.length})
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={(e) => handlePerQuestionUpload(q.id, e)}
                      style={{ display: 'none' }}
                    />
                  </label>
                  {['α', 'β', 'γ', 'λ', 'Δ', '→', '±', 'H₂O', 'CO₂'].map((sym) => (
                    <button
                      key={sym}
                      className="year-pill"
                      style={{ cursor: 'pointer' }}
                      onClick={() =>
                        setTypedAnswers((prev) => ({ ...prev, [q.id]: (prev[q.id] || '') + sym }))
                      }
                    >
                      {sym}
                    </button>
                  ))}
                </div>

                {qImgs.length > 0 && (
                  <div className="sheet-thumb-grid">
                    {qImgs.map((img) => (
                      <div key={img.id} className="sheet-thumb">
                        <img src={img.dataUrl} alt={img.name} />
                        <div className="sheet-thumb-meta">
                          <span>{img.name} ({img.sizeKb} KB)</span>
                          <button
                            className="pencil-mini-btn"
                            onClick={() =>
                              setPerQuestionSheets((prev) => ({
                                ...prev,
                                [q.id]: (prev[q.id] || []).filter((x) => x.id !== img.id),
                              }))
                            }
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* AI Per-Question Grading Feedback */}
                {graded && (
                  <div className="callout-box callout-example" style={{ marginTop: 14 }}>
                    <div className="callout-title">
                      AI Examiner Evaluation · {graded.awarded}/{graded.maxMarks} Marks
                    </div>
                    <p><MathText text={graded.examinerFeedback} katexReady={katexReady} /></p>
                    {graded.strengths?.length > 0 && (
                      <p><strong>Earned Marks For:</strong> {graded.strengths.join(' · ')}</p>
                    )}
                    {graded.missingPoints?.length > 0 && (
                      <p style={{ color: 'var(--rose)' }}>
                        <strong>Missing / To Improve:</strong> {graded.missingPoints.join(' · ')}
                      </p>
                    )}
                  </div>
                )}

                {/* Reveal Ideal Model Answer & Self-Grade Slider after Submit or Self-Check */}
                {(report || showSelfMode) && (
                  <details style={{ marginTop: 12 }}>
                    <summary style={{ cursor: 'pointer', fontWeight: 700, color: 'var(--accent)', fontSize: '0.9rem' }}>
                      View Official Model Answer &amp; Marking Rubric
                    </summary>
                    <div className="callout-box callout-definition" style={{ marginTop: 8 }}>
                      <div className="callout-title">Marking Rubric ({q.marks} Marks)</div>
                      <ul style={{ margin: '0 0 10px', paddingLeft: 18 }}>
                        {q.rubric.map((r, ri) => (
                          <li key={ri} style={{ fontSize: '0.88rem', marginBottom: 3 }}>{r}</li>
                        ))}
                      </ul>
                      <div className="theory-prose">
                        {q.modelAnswer.split('\n\n').map((p, pi) => (
                          <p key={pi}><MathText text={p} katexReady={katexReady} /></p>
                        ))}
                      </div>
                    </div>
                    {showSelfMode && !report && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 8 }}>
                        <strong style={{ fontSize: '0.85rem' }}>Self-Award Marks:</strong>
                        <input
                          type="range"
                          min={0}
                          max={q.marks}
                          step={0.5}
                          value={selfScores[q.id] ?? 0}
                          onChange={(e) =>
                            setSelfScores((prev) => ({ ...prev, [q.id]: Number(e.target.value) }))
                          }
                        />
                        <span className="star-badge star-5">
                          {selfScores[q.id] ?? 0} / {q.marks}M
                        </span>
                      </div>
                    )}
                  </details>
                )}
              </article>
            );
          })}

          {/* Final Submit & Grade Bar */}
          <div className="topic-card" style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontWeight: 800, fontSize: '1.02rem' }}>Ready to Submit Full Exam Script?</div>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                AI grades all typed answers + all uploaded photos/PDF pages simultaneously with Burdwan step-marking.
              </div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <button
                className="pill-btn active"
                style={{ padding: '11px 22px', fontSize: '0.92rem' }}
                onClick={handleSubmitForAiGrading}
                disabled={grading}
              >
                {grading ? <Loader2 size={16} className="spin" /> : <CheckCircle2 size={16} />}
                {grading ? `AI examiner grading… ${busySeconds}s` : 'Submit & Grade All Answers with AI'}
              </button>
              {grading && (
                <button className="icon-btn" style={{ padding: '11px 16px' }} onClick={() => abortRef.current?.abort()}>
                  Cancel grading
                </button>
              )}
              <button
                className="icon-btn"
                style={{ padding: '11px 16px' }}
                onClick={() => {
                  setTimerRunning(false);
                  setShowSelfMode(true);
                }}
              >
                <Eye size={15} /> Reveal Answers &amp; Self-Grade
              </button>
            </div>
          </div>

          {gradeError && (
            <div className="callout-box callout-note">
              <div className="callout-title" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <AlertTriangle size={15} /> Grading Notice
              </div>
              <p>{gradeError}</p>
            </div>
          )}

          {/* Full AI Scorecard Summary */}
          {report && (
            <section className="hero-banner" style={{ borderLeft: '5px solid var(--emerald)' }}>
              <div className="hero-eyebrow"><Award size={14} /> Official AI Examiner Scorecard</div>
              <h2 style={{ fontSize: '1.65rem', marginBottom: 8 }}>
                Final Score: {report.totalAwarded} / {report.totalPossible} Marks ({Math.round(report.percentage)}%) · Grade {report.grade}
              </h2>
              <p style={{ margin: '0 0 12px', fontSize: '0.98rem', lineHeight: 1.65 }}>
                <MathText text={report.overallVerdict} katexReady={katexReady} />
              </p>
              {report.weakTopicsToRevise?.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
                  <strong style={{ fontSize: '0.86rem' }}>Revise Next:</strong>
                  {report.weakTopicsToRevise.map((w, i) => (
                    <span key={i} className="repeat-pill">{w}</span>
                  ))}
                </div>
              )}
            </section>
          )}

          {showSelfMode && !report && (
            <div className="callout-box callout-example">
              <div className="callout-title">Your Self-Evaluated Score</div>
              <p>
                <strong>
                  {selfAwardedTotal} / {paper.totalMarks} Marks ({Math.round((selfAwardedTotal / Math.max(1, paper.totalMarks)) * 100)}%)
                </strong>{' '}
                — Use the sliders under each revealed Model Answer above to tally your exact mock score!
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
};
