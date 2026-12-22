export type StarRating = 3 | 4 | 5;

export type ThemeMode = 'paper' | 'midnight' | 'sepia';

export type ViewMode = 'full' | 'pyqs' | 'formulas';

export interface FigureAsset {
  id: string;
  src: string;
  title: string;
  caption: string;
  sourceLabel: string;
  sourceType: 'cropped-note' | 'web-verified';
}

export interface PyqItem {
  id: string;
  question: string;
  years: string[];          // e.g. ["2020 (New & Old)", "2021", "2022", "2023", "2024"] or ["Model Expected (MSCH202)"]
  repeatCount: number;      // number of paper appearances (0 for Model Expected)
  marks: string;            // e.g. "5M" or "2–5M"
  stars: StarRating;
  isModelExpected?: boolean;
  answerBlocks: string[];   // Complete self-contained Markdown + LaTeX paragraphs/steps ($...$, $$...$$)
  figure?: FigureAsset;     // Optional diagram embedded directly inside the PYQ solution
  examTip?: string;
}

export interface ComparisonTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface NoteCallout {
  kind: 'definition' | 'derivation' | 'example' | 'note';
  title: string;
  body: string[];
}

export interface NoteSubsection {
  heading: string;
  paragraphs: string[];
  callout?: NoteCallout;
}

export interface TopicSection {
  id: string;
  number: string;           // e.g. "1.1"
  title: string;
  syllabusTag: string;      // Exact CHEM7012 syllabus item covered
  stars: StarRating;
  readMinutes: number;
  intro: string;            // Warm, crystal-clear opening paragraph in easy Indian English
  sections: NoteSubsection[]; // Full structured textbook prose & derivations (NOT sparse bullet summaries)
  formulas?: { label: string; latex: string; note?: string }[];
  tables?: ComparisonTable[];
  figures?: FigureAsset[];
  pyqs: PyqItem[];
}

export interface UnitData {
  id: string;               // "unit-1" ... "unit-8"
  number: number;           // 1..8
  shortTitle: string;
  title: string;
  hours: number;
  stars: StarRating;
  accent: string;           // hex accent color
  subtitle: string;
  syllabusScope: string;
  simulatorId?: 'semf' | 'equilibrium' | 'counting' | 'tga' | 'chromatography' | 'glass-fertilizer';
  topics: TopicSection[];
}
