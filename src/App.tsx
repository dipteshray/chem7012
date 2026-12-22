import React, { useEffect, useMemo, useState, useCallback } from 'react';
import {
  ArrowUp,
  Atom,
  Award,
  Bookmark,
  Bot,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Coffee,
  Compass,
  Eye,
  FileCheck2,
  Filter,
  Flame,
  Highlighter,
  Home,
  ListTree,
  Moon,
  Printer,
  Search,
  StickyNote,
  Sun,
  Type,
  X,
  ZoomIn,
} from 'lucide-react';
import { ALL_UNITS } from './data';
import { FigureAsset, ThemeMode, ViewMode } from './types';
import { FormulaBlock, MathText } from './components/MathText';
import { PyqCard, StarBadge } from './components/PyqCard';
import { SearchModal } from './components/SearchModal';
import { UnitSimulator } from './components/Simulators';
import { UnitConceptAnimation } from './components/ConceptAnimations';
import { AiTutorSidebar } from './components/AiTutorSidebar';
import { AiChat } from './components/AiChat';
import { AiExamCenter } from './components/AiExamCenter';
import { HomePage } from './components/HomePage';
import { StudyToolkit, ToolkitTab } from './components/StudyToolkit';
import {
  MarksBucket,
  QuestionCategory,
  getMarksBucket,
  getQuestionCategory,
} from './utils/studyData';
import {
  PencilTool,
  SavedAnnotation,
  StudyPencilBar,
  loadAnnotations,
  repaintAllAnnotations,
  saveAnnotations,
} from './components/StudyPencil';

type ActivePage =
  | { kind: 'home' }
  | { kind: 'ai' }
  | { kind: 'pyq-bank' }
  | { kind: 'exam' }
  | { kind: 'toolkit'; tab: ToolkitTab }
  | { kind: 'unit'; unitId: string };

type FontSizeMode = 'normal' | 'large' | 'xl';

const STORAGE_KEYS = {
  theme: 'chem7012_theme_v2',
  font: 'chem7012_font_v1',
  mastered: 'chem7012_mastered_topics_v2',
  solved: 'chem7012_solved_pyqs_v2',
  bookmarks: 'chem7012_bookmarks_v1',
  stickies: 'chem7012_stickies_v1',
  examDate: 'chem7012_exam_date_v1',
};

function loadJsonArray(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function loadJsonObject<T>(key: string): Record<string, T> {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

export const App: React.FC = () => {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.theme) as ThemeMode | null;
      return saved === 'midnight' || saved === 'sepia' || saved === 'paper' ? saved : 'paper';
    } catch {
      return 'paper';
    }
  });
  const [fontSize, setFontSize] = useState<FontSizeMode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.font) as FontSizeMode | null;
      return saved === 'normal' || saved === 'large' || saved === 'xl' ? saved : 'normal';
    } catch {
      return 'normal';
    }
  });

  // Start on the stunning animated Home Showcase page!
  const [page, setPage] = useState<ActivePage>(() =>
    typeof window !== 'undefined' && window.location.pathname.replace(/\/+$/, '') === '/ai'
      ? { kind: 'ai' }
      : { kind: 'home' }
  );
  const [viewMode, setViewMode] = useState<ViewMode>('full');
  const [recallMode, setRecallMode] = useState(false);

  // Filters (Stars, Year, Marks 2-3M / 4-5M / 6-10M, Question Type)
  const [minStars, setMinStars] = useState<0 | 4 | 5>(0);
  const [yearFilter, setYearFilter] = useState<string>('all');
  const [marksFilter, setMarksFilter] = useState<MarksBucket>('all');
  const [catFilter, setCatFilter] = useState<QuestionCategory>('all');
  const [bankUnitFilter, setBankUnitFilter] = useState<string>('all');

  const [expandedUnits, setExpandedUnits] = useState<Record<string, boolean>>({ 'unit-1': true });
  const [masteredTopics, setMasteredTopics] = useState<string[]>(() => loadJsonArray(STORAGE_KEYS.mastered));
  const [solvedPyqs, setSolvedPyqs] = useState<string[]>(() => loadJsonArray(STORAGE_KEYS.solved));
  const [bookmarks, setBookmarks] = useState<Record<string, 'revise' | 'doubt'>>(() =>
    loadJsonObject<'revise' | 'doubt'>(STORAGE_KEYS.bookmarks)
  );
  const [stickyNotes, setStickyNotes] = useState<Record<string, string>>(() =>
    loadJsonObject<string>(STORAGE_KEYS.stickies)
  );
  const [openTopicSticky, setOpenTopicSticky] = useState<Record<string, boolean>>({});
  const [examDate, setExamDate] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.examDate) || '';
    } catch {
      return '';
    }
  });

  // Study Pencil & Side AI Tutor
  const [pencilOpen, setPencilOpen] = useState(false);
  const [activeTool, setActiveTool] = useState<PencilTool>('off');
  const [annotations, setAnnotations] = useState<SavedAnnotation[]>(() => loadAnnotations());
  const [aiOpen, setAiOpen] = useState(false);

  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [lightboxFig, setLightboxFig] = useState<FigureAsset | null>(null);
  const [scrollPct, setScrollPct] = useState(0);
  const [showBackTop, setShowBackTop] = useState(false);
  const [activeTopicId, setActiveTopicId] = useState<string>('');
  const [katexReady, setKatexReady] = useState<boolean>(() => typeof window !== 'undefined' && Boolean(window.katex));

  useEffect(() => {
    if (katexReady) return;
    let tries = 0;
    const timer = window.setInterval(() => {
      tries += 1;
      if (window.katex) {
        setKatexReady(true);
        window.clearInterval(timer);
      } else if (tries > 50) {
        window.clearInterval(timer);
      }
    }, 120);
    return () => window.clearInterval(timer);
  }, [katexReady]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem(STORAGE_KEYS.theme, theme); } catch { /* ignore */ }
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-font', fontSize);
    try { localStorage.setItem(STORAGE_KEYS.font, fontSize); } catch { /* ignore */ }
  }, [fontSize]);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.mastered, JSON.stringify(masteredTopics)); } catch { /* ignore */ }
  }, [masteredTopics]);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.solved, JSON.stringify(solvedPyqs)); } catch { /* ignore */ }
  }, [solvedPyqs]);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(bookmarks)); } catch { /* ignore */ }
  }, [bookmarks]);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.stickies, JSON.stringify(stickyNotes)); } catch { /* ignore */ }
  }, [stickyNotes]);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.examDate, examDate); } catch { /* ignore */ }
  }, [examDate]);

  useEffect(() => {
    saveAnnotations(annotations);
  }, [annotations]);

  useEffect(() => {
    const id = window.setTimeout(() => {
      repaintAllAnnotations(annotations);
    }, 65);
    return () => window.clearTimeout(id);
  }, [annotations, page, viewMode, minStars, yearFilter, marksFilter, catFilter, katexReady]);

  // Tap-to-Reveal handler for Recall Mode masked highlights
  useEffect(() => {
    if (!recallMode) return;
    const onClick = (e: MouseEvent) => {
      const mark = (e.target as HTMLElement)?.closest<HTMLElement>('mark.exam-hl');
      if (mark) mark.classList.toggle('revealed');
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [recallMode]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setLightboxFig(null);
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setScrollPct(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
      setShowBackTop(window.scrollY > 520);

      if (page.kind === 'unit') {
        const unit = ALL_UNITS.find((u) => u.id === page.unitId);
        if (!unit) return;
        let current = unit.topics[0]?.id || '';
        for (const t of unit.topics) {
          const el = document.getElementById(t.id);
          if (el && el.getBoundingClientRect().top <= 145) current = t.id;
        }
        setActiveTopicId(current);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [page]);

  // Preserve reading position across theme/font changes.
  const keepScroll = (fn: () => void) => {
    const y = window.scrollY;
    fn();
    window.requestAnimationFrame(() => window.scrollTo({ top: y }));
  };
  const cycleTheme = () => keepScroll(() => setTheme((t) => (t === 'paper' ? 'midnight' : t === 'midnight' ? 'sepia' : 'paper')));
  const cycleFontSize = () => keepScroll(() => setFontSize((f) => (f === 'normal' ? 'large' : f === 'large' ? 'xl' : 'normal')));

  const handleAddAnnotation = useCallback((ann: SavedAnnotation) => setAnnotations((prev) => [...prev, ann]), []);
  const handleRemoveAnnotation = useCallback((id: string) => setAnnotations((prev) => prev.filter((a) => a.id !== id)), []);
  const handleClearAnnotations = useCallback(() => setAnnotations([]), []);

  const toggleMastered = useCallback((topicId: string) => {
    setMasteredTopics((prev) => (prev.includes(topicId) ? prev.filter((x) => x !== topicId) : [...prev, topicId]));
  }, []);

  const toggleSolved = useCallback((pyqId: string) => {
    setSolvedPyqs((prev) => (prev.includes(pyqId) ? prev.filter((x) => x !== pyqId) : [...prev, pyqId]));
  }, []);

  const toggleBookmark = useCallback((id: string, kind: 'revise' | 'doubt') => {
    setBookmarks((prev) => {
      const next = { ...prev };
      if (next[id] === kind) delete next[id];
      else next[id] = kind;
      return next;
    });
  }, []);

  const updateSticky = useCallback((id: string, text: string) => {
    setStickyNotes((prev) => ({ ...prev, [id]: text }));
  }, []);

  const exportBackup = () => {
    const payload = {
      version: 'chem7012-v4',
      exportedAt: new Date().toISOString(),
      masteredTopics,
      solvedPyqs,
      annotations,
      bookmarks,
      stickyNotes,
      examDate,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `CHEM7012_Study_Backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importBackup = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result));
        if (Array.isArray(data.masteredTopics)) setMasteredTopics(data.masteredTopics);
        if (Array.isArray(data.solvedPyqs)) setSolvedPyqs(data.solvedPyqs);
        if (Array.isArray(data.annotations)) setAnnotations(data.annotations);
        if (data.bookmarks && typeof data.bookmarks === 'object') setBookmarks(data.bookmarks);
        if (data.stickyNotes && typeof data.stickyNotes === 'object') setStickyNotes(data.stickyNotes);
        if (typeof data.examDate === 'string') setExamDate(data.examDate);
        window.alert('Study backup restored successfully!');
      } catch {
        window.alert('Invalid backup JSON file.');
      }
    };
    reader.readAsText(file);
  };

  const navigateToUnit = useCallback((unitId: string, elementId?: string) => {
    setPage({ kind: 'unit', unitId });
    setExpandedUnits((prev) => ({ ...prev, [unitId]: true }));
    setDrawerOpen(false);
    setMinStars(0);
    setYearFilter('all');
    setMarksFilter('all');
    setCatFilter('all');
    if (elementId) {
      setViewMode('full');
      window.setTimeout(() => {
        const el = document.getElementById(elementId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 95);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const toggleExpandAllToc = () => {
    const allOpen = ALL_UNITS.every((u) => expandedUnits[u.id]);
    const next: Record<string, boolean> = {};
    for (const u of ALL_UNITS) next[u.id] = !allOpen;
    setExpandedUnits(next);
  };

  const totals = useMemo(() => {
    let topics = 0, pyqs = 0, realPyqs = 0, hours = 0, figures = 0;
    for (const u of ALL_UNITS) {
      hours += u.hours;
      topics += u.topics.length;
      for (const t of u.topics) {
        pyqs += t.pyqs.length;
        realPyqs += t.pyqs.filter((p) => !p.isModelExpected).length;
        figures += (t.figures?.length || 0) + t.pyqs.filter((p) => Boolean(p.figure)).length;
      }
    }
    const pct = topics > 0 ? Math.round((masteredTopics.length / topics) * 100) : 0;
    return { topics, pyqs, realPyqs, hours, figures, pct };
  }, [masteredTopics.length]);

  const activeUnit = useMemo(
    () => (page.kind === 'unit' ? ALL_UNITS.find((u) => u.id === page.unitId) || ALL_UNITS[0] : null),
    [page]
  );

  const activeUnitIdx = activeUnit ? ALL_UNITS.findIndex((u) => u.id === activeUnit.id) : -1;

  const activePageTitle = useMemo(() => {
    if (page.kind === 'home') return 'Home Showcase & Full Syllabus Index';
    if (page.kind === 'pyq-bank') return 'Master 55 Solved Burdwan PYQs Bank';
    if (page.kind === 'exam') return 'AI Written Exam Simulator & Answer Grader';
    if (page.kind === 'toolkit') return `Study Toolkit · ${page.tab}`;
    return activeUnit ? `Unit ${activeUnit.number}: ${activeUnit.title}` : 'CHEM7012 Notes';
  }, [page, activeUnit]);

  const pyqMatchesFilters = (p: (typeof ALL_UNITS)[0]['topics'][0]['pyqs'][0]) => {
    if (minStars > 0 && p.stars < minStars) return false;
    if (yearFilter !== 'all') {
      if (yearFilter === 'model' && !p.isModelExpected) return false;
      if (yearFilter !== 'model' && !p.years.some((y) => y.includes(yearFilter))) return false;
    }
    if (marksFilter !== 'all' && getMarksBucket(p.marks) !== marksFilter) return false;
    if (catFilter !== 'all' && getQuestionCategory(p) !== catFilter) return false;
    return true;
  };

  const allBankPyqs = useMemo(() => {
    const list: {
      unitNumber: number;
      unitId: string;
      accent: string;
      topicTitle: string;
      topicId: string;
      pyq: (typeof ALL_UNITS)[0]['topics'][0]['pyqs'][0];
    }[] = [];
    for (const u of ALL_UNITS) {
      if (bankUnitFilter !== 'all' && u.id !== bankUnitFilter) continue;
      for (const t of u.topics) {
        for (const p of t.pyqs) {
          if (!pyqMatchesFilters(p)) continue;
          list.push({
            unitNumber: u.number,
            unitId: u.id,
            accent: u.accent,
            topicTitle: `${t.number} ${t.title}`,
            topicId: t.id,
            pyq: p,
          });
        }
      }
    }
    return list.sort((a, b) => b.pyq.stars - a.pyq.stars || b.pyq.repeatCount - a.pyq.repeatCount);
  }, [bankUnitFilter, minStars, yearFilter, marksFilter, catFilter]);

  const ThemeIcon = theme === 'paper' ? Sun : theme === 'midnight' ? Moon : Coffee;
  const themeLabel = theme === 'paper' ? 'Paper' : theme === 'midnight' ? 'Midnight' : 'Sepia';

  const renderMasterToc = () => (
    <>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', margin: '4px 6px 8px' }}>
        <span className="sidebar-label" style={{ margin: 0 }}>CHEM7012 Workspace</span>
        <button
          onClick={toggleExpandAllToc}
          style={{ background: 'none', border: 'none', color: 'var(--accent)', fontSize: '0.72rem', fontWeight: 700, padding: '2px 4px' }}
        >
          {ALL_UNITS.every((u) => expandedUnits[u.id]) ? 'Collapse' : 'Expand All'}
        </button>
      </div>

      <button
        className={`unit-nav-btn ${page.kind === 'home' ? 'active' : ''}`}
        onClick={() => { setPage({ kind: 'home' }); setDrawerOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
      >
        <span className="unit-dot" style={{ background: '#0f5e52' }}><Home size={13} /></span>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontWeight: 700, fontSize: '0.84rem' }}>Home Showcase &amp; Index</div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-soft)' }}>8 Units · {totals.pct}% Mastered</div>
        </div>
      </button>

      <button
        className={`unit-nav-btn ${page.kind === 'exam' ? 'active' : ''}`}
        onClick={() => { setPage({ kind: 'exam' }); setDrawerOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
      >
        <span className="unit-dot" style={{ background: '#9c2b3f' }}><FileCheck2 size={13} /></span>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontWeight: 700, fontSize: '0.84rem' }}>AI Written Exam &amp; Grader</div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-soft)' }}>2M–10M · Photo / PDF AI Score</div>
        </div>
      </button>

      <button
        className={`unit-nav-btn ${page.kind === 'ai' ? 'active' : ''}`}
        onClick={() => { setPage({ kind: 'ai' }); setDrawerOpen(false); window.history.pushState(null, '', '/ai'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
      >
        <span className="unit-dot" style={{ background: '#0f5e52' }}><Bot size={13} /></span>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontWeight: 700, fontSize: '0.84rem' }}>AI Study Tutor</div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-soft)' }}>Saved chats · reads all 8 units</div>
        </div>
      </button>

      <button
        className={`unit-nav-btn ${page.kind === 'pyq-bank' ? 'active' : ''}`}
        onClick={() => { setPage({ kind: 'pyq-bank' }); setDrawerOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
      >
        <span className="unit-dot" style={{ background: '#8a5a00' }}><Flame size={13} /></span>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontWeight: 700, fontSize: '0.84rem' }}>All 55 Solved PYQs Bank</div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-soft)' }}>Filter by 2–10M &amp; Type</div>
        </div>
      </button>

      <button
        className={`unit-nav-btn ${page.kind === 'toolkit' ? 'active' : ''}`}
        onClick={() => { setPage({ kind: 'toolkit', tab: 'derivations' }); setDrawerOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
      >
        <span className="unit-dot" style={{ background: '#175d7a' }}><Compass size={13} /></span>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontWeight: 700, fontSize: '0.84rem' }}>Study Toolkit &amp; Cram Sheet</div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-soft)' }}>Derivations · Numericals · Audio</div>
        </div>
      </button>

      <div className="sidebar-label">Jump to Any Unit &amp; Topic</div>
      {ALL_UNITS.map((u) => {
        const isCurrentUnit = page.kind === 'unit' && page.unitId === u.id;
        const isOpen = Boolean(expandedUnits[u.id]);
        const doneCount = u.topics.filter((t) => masteredTopics.includes(t.id)).length;
        return (
          <div className="toc-unit-group" key={u.id}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <button
                className={`unit-nav-btn ${isCurrentUnit ? 'active' : ''}`}
                style={{ marginBottom: 0, flex: 1 }}
                onClick={() => navigateToUnit(u.id)}
              >
                <span className="unit-dot" style={{ background: u.accent }}>{u.number}</span>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.82rem', lineHeight: 1.25 }}>{u.shortTitle}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.68rem', color: 'var(--text-soft)', marginTop: 2 }}>
                    <span>{u.hours}h · {'★'.repeat(u.stars)}</span>
                    <span style={{ color: doneCount === u.topics.length ? 'var(--emerald)' : 'inherit' }}>
                      {doneCount}/{u.topics.length}
                    </span>
                  </div>
                </div>
              </button>
              <button
                aria-label={`Toggle Unit ${u.number} topics`}
                onClick={() => setExpandedUnits((prev) => ({ ...prev, [u.id]: !prev[u.id] }))}
                style={{ background: 'transparent', border: 'none', color: 'var(--text-soft)', padding: '6px 5px', borderRadius: 8 }}
              >
                {isOpen ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
              </button>
            </div>

            {isOpen && (
              <div className="toc-topic-list">
                {u.topics.map((t) => {
                  const isActiveTopic = isCurrentUnit && activeTopicId === t.id;
                  const done = masteredTopics.includes(t.id);
                  return (
                    <button
                      key={t.id}
                      className={`toc-topic-btn ${isActiveTopic ? 'active' : ''}`}
                      onClick={() => navigateToUnit(u.id, t.id)}
                    >
                      <span><strong>{t.number}</strong> {t.title}</span>
                      <span style={{ flexShrink: 0, display: 'inline-flex', alignItems: 'center', gap: 3, fontSize: '0.66rem', color: done ? 'var(--emerald)' : 'var(--gold)' }}>
                        ★{t.stars}
                        {done && <CheckCircle2 size={11} />}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </>
  );

  return (
    <>
      <div className="scroll-progress-bar" style={{ width: `${scrollPct}%` }} />

      {/* Sticky Top Header — Zero-Overflow Mobile & Full Desktop */}
      <header className="top-header">
        <div className="header-left">
          <button className="icon-btn mobile-menu-btn" onClick={() => setDrawerOpen(true)} aria-label="Open Table of Contents">
            <ListTree size={16} />
            <span>TOC</span>
          </button>
          <button
            className="brand-btn"
            onClick={() => { setPage({ kind: 'home' }); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          >
            <div className="brand-logo"><Atom size={18} /></div>
            <div className="brand-text">
              <div className="brand-title">
                <span className="brand-title-full">CHEM7012 · Complete Study Notes</span>
                <span className="brand-title-short">CHEM7012</span>
              </div>
              <div className="brand-sub">B.Sc. Chemistry NEP Sem VII · Univ. of Burdwan</div>
            </div>
          </button>
        </div>

        <div className="header-actions">
          <button className="search-trigger desktop-only" onClick={() => setSearchOpen(true)}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
              <Search size={15} />
              <span className="search-text">Search topics, derivations, PYQs...</span>
            </span>
            <span className="kbd-chip">Ctrl K</span>
          </button>

          <button
            className={`icon-btn ${aiOpen ? 'active' : ''} desktop-only`}
            onClick={() => setAiOpen((v) => !v)}
            title="Open CHEM7012 AI Study Tutor (Reads Current Page + Whole Website)"
          >
            <Bot size={15} />
            <span>AI Tutor</span>
          </button>

          <button
            className={`icon-btn ${pencilOpen ? 'active' : ''}`}
            onClick={() => {
              setPencilOpen((v) => {
                const next = !v;
                if (next && activeTool === 'off') setActiveTool('hl-yellow');
                if (!next) setActiveTool('off');
                return next;
              });
            }}
            title="Study Pencil: Highlight & Underline Notes"
            aria-label="Toggle Study Pencil"
          >
            <Highlighter size={15} />
            <span className="pencil-btn-label">Pencil</span>
            {annotations.length > 0 && <span className="count-dot">{annotations.length}</span>}
          </button>

          <button className="icon-btn" onClick={cycleFontSize} title="Text Size (Normal / Large / XL)" aria-label="Font Size">
            <Type size={15} />
            <span>{fontSize === 'normal' ? 'A' : fontSize === 'large' ? 'A+' : 'A++'}</span>
          </button>

          <button className="icon-btn desktop-only" onClick={cycleTheme} title="Theme (Paper / Midnight / Sepia)">
            <ThemeIcon size={15} />
            <span>{themeLabel}</span>
          </button>

          <button className="icon-btn desktop-only" onClick={() => window.print()} title="Print / Save PDF">
            <Printer size={15} />
          </button>
        </div>
      </header>

      {/* Main 3-Column App Shell */}
      <div className="app-shell">
        <aside className="left-sidebar" aria-label="Master Table of Contents">
          {renderMasterToc()}
        </aside>

        <main className={`main-content ${recallMode ? 'recall-active' : ''}`}>
          {/* ================= ANIMATED HOME SHOWCASE ================= */}
          {page.kind === 'home' && (
            <HomePage
              units={ALL_UNITS}
              totals={totals}
              masteredTopics={masteredTopics}
              examDate={examDate}
              onNavigateUnit={navigateToUnit}
              onOpenPyqBank={(stars = 0) => {
                setMinStars(stars);
                setPage({ kind: 'pyq-bank' });
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenExamCenter={() => {
                setPage({ kind: 'exam' });
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenToolkit={(tab) => {
                setPage({ kind: 'toolkit', tab: tab as ToolkitTab });
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenAiTutor={() => setAiOpen(true)}
              onZoomFigure={setLightboxFig}
            />
          )}

          {/* ================= DEDICATED AI TUTOR PAGE (/ai) ================= */}
          {page.kind === 'ai' && (
            <section className="ai-page">
              <div className="hero-banner" style={{ padding: '24px 26px', marginBottom: 16 }}>
                <div className="hero-eyebrow"><Bot size={13} /> CHEM7012 AI Study Tutor</div>
                <h1 style={{ fontSize: 'clamp(1.38rem, 2.5vw, 1.78rem)' }}>Ask anything from the syllabus</h1>
                <p style={{ margin: '8px 0 0', fontSize: '0.94rem', lineHeight: 1.65, color: 'var(--text-muted)' }}>
                  Answers are grounded in this site's complete notes, formulas and solved PYQs across all 8 units,
                  written for Burdwan subjective 2M–10M exams. Chats are saved in your browser — keep many, start new ones any time.
                </p>
              </div>
              <AiChat
                units={ALL_UNITS}
                activePageTitle="CHEM7012 AI Tutor page"
                activeUnit={null}
                katexReady={katexReady}
                variant="page"
              />
            </section>
          )}

          {/* ================= AI WRITTEN EXAM & GRADER ================= */}
          {page.kind === 'exam' && (
            <AiExamCenter units={ALL_UNITS} katexReady={katexReady} />
          )}

          {/* ================= V4 SUBJECTIVE STUDY TOOLKIT ================= */}
          {page.kind === 'toolkit' && (
            <StudyToolkit
              tab={page.tab}
              onSelectTab={(t) => setPage({ kind: 'toolkit', tab: t })}
              units={ALL_UNITS}
              katexReady={katexReady}
              bookmarks={bookmarks}
              stickyNotes={stickyNotes}
              onUpdateSticky={updateSticky}
              onToggleBookmark={toggleBookmark}
              examDate={examDate}
              onSetExamDate={setExamDate}
              annotationCount={annotations.length}
              onExportBackup={exportBackup}
              onImportBackup={importBackup}
              onNavigateUnit={navigateToUnit}
              onZoomFigure={setLightboxFig}
            />
          )}

          {/* ================= MASTER PYQ BANK VIEW ================= */}
          {page.kind === 'pyq-bank' && (
            <>
              <div className="hero-banner" style={{ padding: '24px 26px', marginBottom: 20 }}>
                <div className="hero-eyebrow"><Award size={13} /> Strictly In-Syllabus Burdwan 2020–2024 Written PYQs + Model Qs</div>
                <h1 style={{ fontSize: 'clamp(1.38rem, 2.5vw, 1.78rem)' }}>Complete Solved Written PYQ Bank ({allBankPyqs.length} Questions)</h1>
                <p style={{ margin: '8px 0 0', fontSize: '0.94rem', lineHeight: 1.65, color: 'var(--text-muted)' }}>
                  Filter by exact <strong>marks weightage (2–3M, 4–5M, 6–10M)</strong>, <strong>question type</strong> (derivations, numericals, draw/graph, compare), star priority, year, or unit. Tap a question to reveal its solved answer.
                </p>
              </div>

              <div className="filter-bar">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-soft)', flexShrink: 0 }}>
                  <Filter size={14} /> Marks:
                </span>
                {(
                  [
                    { id: 'all', lbl: 'All Marks' },
                    { id: 'short', lbl: '2–3M Short' },
                    { id: 'medium', lbl: '4–5M Med' },
                    { id: 'long', lbl: '6–10M Long' },
                  ] as { id: MarksBucket; lbl: string }[]
                ).map((mb) => (
                  <button key={mb.id} className={`pill-btn ${marksFilter === mb.id ? 'active' : ''}`} onClick={() => setMarksFilter(mb.id)}>
                    {mb.lbl}
                  </button>
                ))}

                <span className="filter-divider" />

                <select value={catFilter} onChange={(e) => setCatFilter(e.target.value as QuestionCategory)} className="filter-select" style={{ marginLeft: 0 }}>
                  <option value="all">Type: All Written</option>
                  <option value="derivation">Derivations &amp; Proofs</option>
                  <option value="numerical">Numericals</option>
                  <option value="diagram">Draw / Graph / Sketch</option>
                  <option value="compare">Compare / Differentiate</option>
                  <option value="theory">Conceptual / Reasoning</option>
                </select>

                <select value={yearFilter} onChange={(e) => setYearFilter(e.target.value)} className="filter-select" style={{ marginLeft: 0 }}>
                  <option value="all">Year: All</option>
                  <option value="2024">2024</option>
                  <option value="2023">2023</option>
                  <option value="2022">2022</option>
                  <option value="2021">2021</option>
                  <option value="2020">2020</option>
                  <option value="model">Model (MSCH202)</option>
                </select>

                <select value={bankUnitFilter} onChange={(e) => setBankUnitFilter(e.target.value)} className="filter-select">
                  <option value="all">All 8 Units</option>
                  {ALL_UNITS.map((u) => (
                    <option key={u.id} value={u.id}>Unit {u.number}: {u.shortTitle}</option>
                  ))}
                </select>
              </div>

              {allBankPyqs.length === 0 ? (
                <div className="topic-card" style={{ textAlign: 'center', color: 'var(--text-soft)' }}>
                  No written PYQs match that exact filter combination. Try resetting one filter!
                </div>
              ) : (
                allBankPyqs.map((item) => (
                  <div key={item.pyq.id} style={{ marginBottom: 18 }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 6, marginBottom: 6, padding: '0 4px' }}>
                      <span style={{ fontSize: '0.82rem', fontWeight: 700, color: item.accent }}>
                        Unit {item.unitNumber} · {item.topicTitle}
                      </span>
                      <button className="pill-btn" style={{ padding: '4px 10px', fontSize: '0.76rem' }} onClick={() => navigateToUnit(item.unitId, item.topicId)}>
                        Jump to Full Note →
                      </button>
                    </div>
                    <PyqCard
                      pyq={item.pyq}
                      solved={solvedPyqs.includes(item.pyq.id)}
                      onToggleSolved={toggleSolved}
                      onZoomFigure={setLightboxFig}
                      bookmark={bookmarks[item.pyq.id]}
                      onToggleBookmark={toggleBookmark}
                      stickyNote={stickyNotes[item.pyq.id] || ''}
                      onUpdateSticky={updateSticky}
                      katexReady={katexReady}
                      defaultExpanded={false}
                    />
                  </div>
                ))
              )}
            </>
          )}

          {/* ================= UNIT PURE STUDY NOTES VIEW ================= */}
          {page.kind === 'unit' && activeUnit && (
            <>
              <section className="hero-banner" style={{ borderLeft: `5px solid ${activeUnit.accent}`, padding: '24px 26px', marginBottom: 18 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                  <span style={{ fontSize: '0.76rem', fontWeight: 800, padding: '4px 11px', borderRadius: 999, background: activeUnit.accent, color: '#fff' }}>
                    UNIT {activeUnit.number} OF 8 · {activeUnit.hours} HOURS · {activeUnit.topics.length} SYLLABUS TOPICS
                  </span>
                  <StarBadge stars={activeUnit.stars} prefix="Unit Importance" />
                </div>
                <h1 style={{ fontSize: 'clamp(1.42rem, 2.5vw, 1.95rem)' }}>{activeUnit.title}</h1>
                <p style={{ margin: '10px 0 0', color: 'var(--text-muted)', fontSize: '0.94rem', lineHeight: 1.65 }}>
                  <strong>Official CHEM7012 Syllabus:</strong> {activeUnit.syllabusScope}
                </p>
              </section>

              <div className="filter-bar">
                {(
                  [
                    { id: 'full', label: 'Complete Notes' },
                    { id: 'pyqs', label: 'Solved PYQs' },
                    { id: 'formulas', label: 'Formula Sheet' },
                  ] as { id: ViewMode; label: string }[]
                ).map((m) => (
                  <button key={m.id} className={`pill-btn ${viewMode === m.id ? 'active' : ''}`} onClick={() => setViewMode(m.id)}>
                    {m.label}
                  </button>
                ))}

                <button
                  className={`pill-btn ${recallMode ? 'active' : ''}`}
                  onClick={() => setRecallMode((v) => !v)}
                  title="Tap-to-Reveal Active Recall hides golden exam highlights so you can test yourself while reading!"
                >
                  <Eye size={14} /> {recallMode ? 'Recall Mode ON' : 'Recall Mode'}
                </button>

                <span className="filter-divider" aria-hidden="true" />

                {([0, 5, 4] as const).map((s) => (
                  <button key={s} className={`pill-btn ${minStars === s ? 'active' : ''}`} onClick={() => setMinStars(s)}>
                    {s === 0 ? 'All ★' : s === 5 ? '★★★★★' : '★★★★☆+'}
                  </button>
                ))}

                <select value={marksFilter} onChange={(e) => setMarksFilter(e.target.value as MarksBucket)} className="filter-select" style={{ marginLeft: 0 }}>
                  <option value="all">Marks: All</option>
                  <option value="short">2–3M Short</option>
                  <option value="medium">4–5M Med</option>
                  <option value="long">6–10M Long</option>
                </select>

                <select value={yearFilter} onChange={(e) => setYearFilter(e.target.value)} aria-label="Filter PYQ Year" className="filter-select">
                  <option value="all">Year: All</option>
                  <option value="2024">2024</option>
                  <option value="2023">2023</option>
                  <option value="2022">2022</option>
                  <option value="2021">2021</option>
                  <option value="2020">2020</option>
                  <option value="model">Model Qs</option>
                </select>
              </div>

              {viewMode === 'full' && (
                <div id="unit-animation" style={{ marginBottom: 22 }}>
                  <UnitConceptAnimation unitNumber={activeUnit.number} />
                </div>
              )}

              {activeUnit.topics
                .filter((t) => minStars === 0 || t.stars >= minStars)
                .map((topic) => {
                  const isMastered = masteredTopics.includes(topic.id);
                  const visiblePyqs = topic.pyqs.filter(pyqMatchesFilters);

                  if (viewMode === 'formulas' && (!topic.formulas || topic.formulas.length === 0)) return null;
                  if (viewMode === 'pyqs' && visiblePyqs.length === 0) return null;

                  return (
                    <article className="topic-card" id={topic.id} key={topic.id}>
                      <div className="topic-header">
                        <div style={{ flex: 1, minWidth: 220 }}>
                          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                            <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.8rem', fontWeight: 800, color: activeUnit.accent }}>
                              SECTION {topic.number}
                            </span>
                            <StarBadge stars={topic.stars} prefix="Topic" />
                            <span style={{ fontSize: '0.78rem', color: 'var(--text-soft)' }}>~{topic.readMinutes} min study</span>
                          </div>
                          <h2 className="topic-title">{topic.title}</h2>
                          <div style={{ marginTop: 10 }}>
                            <span className="syllabus-tag">Syllabus Point: {topic.syllabusTag}</span>
                          </div>
                        </div>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                          <button
                            className={`pill-btn ${bookmarks[topic.id] === 'revise' ? 'active' : ''}`}
                            onClick={() => toggleBookmark(topic.id, 'revise')}
                            title="Bookmark topic for revision"
                          >
                            <Bookmark size={14} /> {bookmarks[topic.id] === 'revise' ? 'Saved' : 'Save'}
                          </button>
                          <button
                            className={`pill-btn ${openTopicSticky[topic.id] || stickyNotes[topic.id] ? 'active' : ''}`}
                            onClick={() => setOpenTopicSticky((p) => ({ ...p, [topic.id]: !p[topic.id] }))}
                          >
                            <StickyNote size={14} /> My Note
                          </button>
                          <button
                            className={`pill-btn ${isMastered ? 'active' : ''}`}
                            onClick={() => toggleMastered(topic.id)}
                            style={{ background: isMastered ? 'var(--emerald)' : undefined, borderColor: isMastered ? 'var(--emerald)' : undefined }}
                          >
                            <CheckCircle2 size={15} />
                            {isMastered ? 'Mastered ✓' : 'Mark Done'}
                          </button>
                        </div>
                      </div>

                      {openTopicSticky[topic.id] && (
                        <div style={{ marginBottom: 16 }}>
                          <textarea
                            className="exam-textarea"
                            rows={2}
                            value={stickyNotes[topic.id] || ''}
                            onChange={(e) => updateSticky(topic.id, e.target.value)}
                            placeholder={`Personal margin note for Section ${topic.number} (auto-saved)...`}
                          />
                        </div>
                      )}

                      {viewMode === 'full' && (
                        <>
                          <div className="note-intro" data-annotatable={`intro-${topic.id}`}>
                            <MathText text={topic.intro} katexReady={katexReady} />
                          </div>

                          {topic.sections.map((sub, sIdx) => (
                            <section className="note-subsection" id={`${topic.id}-sub-${sIdx}`} data-annotatable={`sub-${topic.id}-${sIdx}`} key={sIdx}>
                              <h3>
                                <span style={{ color: activeUnit.accent, fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.9rem' }}>
                                  {topic.number}.{sIdx + 1}
                                </span>
                                <span><MathText text={sub.heading} katexReady={katexReady} /></span>
                              </h3>
                              {sub.paragraphs.map((para, pIdx) => (
                                <p key={pIdx}><MathText text={para} katexReady={katexReady} /></p>
                              ))}
                              {sub.callout && (
                                <div className={`callout-box callout-${sub.callout.kind}`}>
                                  <div className="callout-title">{sub.callout.title}</div>
                                  {sub.callout.body.map((b, bIdx) => (
                                    <p key={bIdx}><MathText text={b} katexReady={katexReady} /></p>
                                  ))}
                                </div>
                              )}
                            </section>
                          ))}
                        </>
                      )}

                      {(viewMode === 'full' || viewMode === 'formulas') && topic.formulas && topic.formulas.length > 0 && (
                        <div style={{ marginTop: 22 }}>
                          <h3 style={{ fontSize: '1rem', display: 'flex', alignItems: 'center', gap: 7, marginBottom: 10, color: 'var(--accent)' }}>
                            <Calculator size={16} /> Essential Formulas for Section {topic.number}
                          </h3>
                          <div className="formula-grid">
                            {topic.formulas.map((f, idx) => (
                              <div className="formula-card" key={idx}>
                                <div className="formula-label">{f.label}</div>
                                <FormulaBlock latex={f.latex} katexReady={katexReady} />
                                {f.note && <div className="formula-note">{f.note}</div>}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {viewMode === 'full' && topic.tables && topic.tables.map((tbl, tIdx) => (
                        <div key={tIdx} style={{ marginTop: 22 }}>
                          <div style={{ fontWeight: 700, fontSize: '0.96rem', marginBottom: 8 }}>{tbl.title}</div>
                          <div className="table-wrap">
                            <table className="study-table">
                              <thead>
                                <tr>{tbl.headers.map((h, hIdx) => <th key={hIdx}><MathText text={h} katexReady={katexReady} /></th>)}</tr>
                              </thead>
                              <tbody>
                                {tbl.rows.map((row, rIdx) => (
                                  <tr key={rIdx}>{row.map((cell, cIdx) => <td key={cIdx}><MathText text={cell} katexReady={katexReady} /></td>)}</tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      ))}

                      {viewMode === 'full' && topic.figures && topic.figures.length > 0 && (
                        <div className="figure-grid">
                          {topic.figures.map((fig) => (
                            <figure className="figure-card" key={fig.id} style={{ margin: 0 }}>
                              <div className="figure-img-frame" onClick={() => setLightboxFig(fig)} title="Click to zoom full-screen">
                                <img src={fig.src} alt={fig.title} loading="lazy" />
                                <span className="zoom-chip"><ZoomIn size={12} /> Tap to Zoom</span>
                              </div>
                              <figcaption className="figure-meta">
                                <span className={`figure-badge ${fig.sourceType === 'cropped-note' ? 'badge-crop' : 'badge-web'}`}>
                                  {fig.sourceLabel}
                                </span>
                                <div style={{ fontWeight: 700, marginBottom: 4 }}>{fig.title}</div>
                                <div style={{ color: 'var(--text-muted)', lineHeight: 1.5 }}>{fig.caption}</div>
                              </figcaption>
                            </figure>
                          ))}
                        </div>
                      )}

                      {(viewMode === 'full' || viewMode === 'pyqs') && visiblePyqs.length > 0 && (
                        <div className="pyq-section">
                          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 6, marginBottom: 12 }}>
                            <h3 style={{ fontSize: '1.04rem', display: 'flex', alignItems: 'center', gap: 7 }}>
                              <Flame size={17} color="var(--gold)" />
                              Solved Written PYQs for Section {topic.number} ({visiblePyqs.length})
                            </h3>
                            <span style={{ fontSize: '0.78rem', color: 'var(--text-soft)' }}>
                              Tap Rubric for marks split · Blur Test to self-check
                            </span>
                          </div>
                          {visiblePyqs.map((pyq) => (
                            <PyqCard
                              key={pyq.id}
                              pyq={pyq}
                              solved={solvedPyqs.includes(pyq.id)}
                              onToggleSolved={toggleSolved}
                              onZoomFigure={setLightboxFig}
                              bookmark={bookmarks[pyq.id]}
                              onToggleBookmark={toggleBookmark}
                              stickyNote={stickyNotes[pyq.id] || ''}
                              onUpdateSticky={updateSticky}
                              katexReady={katexReady}
                              defaultExpanded={true}
                            />
                          ))}
                        </div>
                      )}
                    </article>
                  );
                })}

              {viewMode === 'full' && activeUnit.simulatorId && (
                <div id="unit-simulator" style={{ marginTop: 14 }}>
                  <UnitSimulator id={activeUnit.simulatorId} />
                </div>
              )}

              <div className="unit-pager">
                {activeUnitIdx > 0 ? (
                  <button className="icon-btn" style={{ padding: '11px 16px' }} onClick={() => navigateToUnit(ALL_UNITS[activeUnitIdx - 1].id)}>
                    <ChevronLeft size={16} /> Unit {ALL_UNITS[activeUnitIdx - 1].number}: {ALL_UNITS[activeUnitIdx - 1].shortTitle}
                  </button>
                ) : <div />}
                {activeUnitIdx < ALL_UNITS.length - 1 && (
                  <button className="icon-btn" style={{ padding: '11px 16px', marginLeft: 'auto' }} onClick={() => navigateToUnit(ALL_UNITS[activeUnitIdx + 1].id)}>
                    Unit {ALL_UNITS[activeUnitIdx + 1].number}: {ALL_UNITS[activeUnitIdx + 1].shortTitle} <ChevronRight size={16} />
                  </button>
                )}
              </div>
            </>
          )}
        </main>

        {/* Right Sticky Sub-Section Outline */}
        <aside className="right-toc" aria-label="On This Page">
          {page.kind === 'unit' && activeUnit ? (
            <>
              <div className="sidebar-label">On This Page · Unit {activeUnit.number}</div>
              {viewMode === 'full' && (
                <a className="toc-link" href="#unit-animation" style={{ fontWeight: 700, color: 'var(--accent)', marginBottom: 6 }}>
                  Visual Concept Animation
                </a>
              )}
              {activeUnit.topics.map((t) => (
                <div key={t.id} style={{ marginBottom: 6 }}>
                  <a href={`#${t.id}`} className={`toc-link ${activeTopicId === t.id ? 'active' : ''}`} style={{ fontWeight: 700 }}>
                    {t.number} {t.title}
                  </a>
                  {t.sections.map((s, si) => (
                    <a key={si} href={`#${t.id}-sub-${si}`} className="toc-link" style={{ paddingLeft: 16, fontSize: '0.75rem', opacity: 0.85 }}>
                      <MathText text={s.heading} katexReady={katexReady} />
                    </a>
                  ))}
                </div>
              ))}
              {activeUnit.simulatorId && viewMode === 'full' && (
                <a className="toc-link" href="#unit-simulator" style={{ fontWeight: 700, color: 'var(--accent)' }}>
                  Interactive Visual Lab
                </a>
              )}
            </>
          ) : (
            <>
              <div className="sidebar-label">Quick Study Jump</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, padding: '4px 4px' }}>
                <button className="toc-link" style={{ textAlign: 'left', background: 'none', border: 'none' }} onClick={() => setAiOpen(true)}>
                  Ask CHEM7012 AI Tutor
                </button>
                <button className="toc-link" style={{ textAlign: 'left', background: 'none', border: 'none' }} onClick={() => setPage({ kind: 'exam' })}>
                  Start Written Mock Exam
                </button>
                <button className="toc-link" style={{ textAlign: 'left', background: 'none', border: 'none' }} onClick={() => setPage({ kind: 'toolkit', tab: 'derivations' })}>
                  13-Proof Derivation Trainer
                </button>
                <button className="toc-link" style={{ textAlign: 'left', background: 'none', border: 'none' }} onClick={() => setPage({ kind: 'toolkit', tab: 'numericals' })}>
                  11 Changed-Number Drills
                </button>
                <button className="toc-link" style={{ textAlign: 'left', background: 'none', border: 'none' }} onClick={() => setPage({ kind: 'toolkit', tab: 'cram' })}>
                  Night-Before Cram Sheet
                </button>
              </div>
            </>
          )}
        </aside>
      </div>

      {/* Always-Available Side AI Doubt Tutor Bot (Reads Active Page + Whole Website) */}
      <AiTutorSidebar
        open={aiOpen}
        onToggle={() => setAiOpen((v) => !v)}
        units={ALL_UNITS}
        activePageTitle={activePageTitle}
        activeUnit={activeUnit}
        katexReady={katexReady}
      />

      {/* Floating Study Pencil Highlighter & Underline Toolbar */}
      <StudyPencilBar
        open={pencilOpen}
        onClose={() => setPencilOpen(false)}
        activeTool={activeTool}
        onSelectTool={setActiveTool}
        annotations={annotations}
        onAddAnnotation={handleAddAnnotation}
        onRemoveAnnotation={handleRemoveAnnotation}
        onClearAll={handleClearAnnotations}
      />

      {/* Back to Top Pill */}
      {showBackTop && !aiOpen && (
        <button
          className="back-top-btn"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
        >
          <ArrowUp size={16} />
        </button>
      )}

      {/* Mobile Bottom Navigation Bar */}
      <nav className="mobile-bottom-nav" aria-label="Mobile Navigation">
        <button
          className={`mobile-nav-item ${page.kind === 'home' ? 'active' : ''}`}
          onClick={() => { setPage({ kind: 'home' }); window.scrollTo({ top: 0 }); }}
        >
          <Home size={19} />
          <span>Home</span>
        </button>
        <button className="mobile-nav-item" onClick={() => setDrawerOpen(true)}>
          <ListTree size={19} />
          <span>TOC</span>
        </button>
        <button
          className={`mobile-nav-item ${page.kind === 'exam' ? 'active' : ''}`}
          onClick={() => { setPage({ kind: 'exam' }); window.scrollTo({ top: 0 }); }}
        >
          <FileCheck2 size={19} />
          <span>Exam</span>
        </button>
        <button className="mobile-nav-item" onClick={() => setSearchOpen(true)}>
          <Search size={19} />
          <span>Search</span>
        </button>
        <button className="mobile-nav-item" onClick={cycleTheme}>
          <ThemeIcon size={19} />
          <span>{themeLabel}</span>
        </button>
      </nav>

      {/* Mobile / Tablet Full Master TOC Drawer */}
      {drawerOpen && (
        <div className="mobile-drawer-overlay" onClick={() => setDrawerOpen(false)}>
          <div className="mobile-drawer" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <strong style={{ fontSize: '0.98rem' }}>CHEM7012 Table of Contents</strong>
              <button className="icon-btn" onClick={() => setDrawerOpen(false)} aria-label="Close TOC">
                <X size={16} />
              </button>
            </div>
            {renderMasterToc()}
          </div>
        </div>
      )}

      {/* Search Palette */}
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} units={ALL_UNITS} onNavigate={navigateToUnit} />

      {/* Full-Screen Diagram Zoom Lightbox */}
      {lightboxFig && (
        <div className="lightbox-modal" onClick={() => setLightboxFig(null)}>
          <div className="lightbox-card" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 10, color: '#111' }}>
              <div>
                <div style={{ fontWeight: 800, fontSize: '0.98rem' }}>{lightboxFig.title}</div>
                <div style={{ fontSize: '0.8rem', color: '#475569' }}>{lightboxFig.sourceLabel}</div>
              </div>
              <button
                onClick={() => setLightboxFig(null)}
                style={{ border: '1px solid #cbd5e1', background: '#f8fafc', color: '#0f172a', borderRadius: 10, padding: '6px 10px', display: 'inline-flex', alignItems: 'center', gap: 4, fontWeight: 600 }}
              >
                <X size={15} /> Close
              </button>
            </div>
            <img src={lightboxFig.src} alt={lightboxFig.title} />
            <p style={{ margin: '10px 0 0', fontSize: '0.88rem', color: '#334155', maxWidth: 820, lineHeight: 1.55 }}>
              {lightboxFig.caption}
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default App;
