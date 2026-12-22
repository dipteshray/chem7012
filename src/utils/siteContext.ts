import { TopicSection, UnitData } from '../types';

export function buildFullSyllabusMap(units: UnitData[]): string {
  return units
    .map((u) => {
      const topicLines = u.topics
        .map(
          (t) =>
            `  - ${t.number} ${t.title} [★${t.stars}, ${t.pyqs.length} PYQs] (Syllabus: ${t.syllabusTag})`
        )
        .join('\n');
      return `UNIT ${u.number}: ${u.title} (${u.hours}h, ★${u.stars})\n${topicLines}`;
    })
    .join('\n\n');
}

export function serializeTopicFullContent(unit: UnitData, t: TopicSection): string {
  const parts: string[] = [
    `## SECTION ${t.number}: ${t.title} (Unit ${unit.number}, ★${t.stars})`,
    `Syllabus: ${t.syllabusTag}`,
    `Intro: ${t.intro}`,
  ];
  for (const s of t.sections) {
    parts.push(`### ${s.heading}`);
    for (const p of s.paragraphs) parts.push(p);
    if (s.callout) parts.push(`[${s.callout.title}]: ${s.callout.body.join(' ')}`);
  }
  if (t.formulas?.length) {
    parts.push('Formulas: ' + t.formulas.map((f) => `${f.label}: $${f.latex}$`).join(' | '));
  }
  if (t.tables?.length) {
    for (const tbl of t.tables) {
      parts.push(
        `Table (${tbl.title}): ${tbl.headers.join(' | ')} || ` +
          tbl.rows.map((r) => r.join(' | ')).join(' ;; ')
      );
    }
  }
  if (t.pyqs.length) {
    parts.push('Solved PYQs (cite years/marks exactly as given, never invent):');
    for (const q of t.pyqs) {
      parts.push(
        `Q [${q.marks}, years: ${q.years.join(', ') || 'model'}, repeated ${q.repeatCount}x, ★${q.stars}]: ${q.question}\nAns: ${q.answerBlocks.join('\n')}`
      );
    }
  }
  return parts.join('\n');
}

export function serializeUnitFullContent(unit: UnitData): string {
  const parts: string[] = [
    `UNIT ${unit.number}: ${unit.title}`,
    `Official CHEM7012 Syllabus: ${unit.syllabusScope}`,
  ];
  for (const t of unit.topics) parts.push(serializeTopicFullContent(unit, t));
  return parts.join('\n');
}

const STOPWORDS = new Set(
  ('the a an and or of to in for with on is are was were be been what why how when where which who whom ' +
    'explain describe derive discuss write give me please sir madam question answer marks mark exam ' +
    'this that these those it its as at by from into about between difference differences compare ' +
    'note notes short long full proper using use used can cannot could should would will shall may might ' +
    'i we you he she they my our your his her their am do does did done have has had not no yes if then than so such')
    .split(/\s+/)
);

function queryTerms(query: string): string[] {
  return [
    ...new Set(
      query
        .toLowerCase()
        .replace(/[^a-z0-9\s-]+/g, ' ')
        .split(/\s+/)
        .filter((w) => w.length >= 3 && !STOPWORDS.has(w))
    ),
  ];
}

function countOccurrences(haystack: string, term: string): number {
  let count = 0;
  let idx = haystack.indexOf(term);
  while (idx !== -1 && count < 12) {
    count++;
    idx = haystack.indexOf(term, idx + term.length);
  }
  return count;
}

/**
 * Retrieve the most relevant topics from the whole site for a question,
 * ranked by weighted term frequency (title/syllabus/formula hits count most,
 * exact phrase matches get a large bonus). Returns full topic content —
 * notes, formulas, tables and complete solved PYQs — up to a char budget,
 * so the tutor answers from the site's own material first.
 */
export function retrieveCrossSiteContext(
  units: UnitData[],
  query: string,
  excludeUnitId?: string,
  budgetChars = 42000
): string {
  const terms = queryTerms(query);
  if (terms.length === 0) return '';
  const phrase = query.toLowerCase().trim();

  const scored: { score: number; unit: UnitData; topic: TopicSection }[] = [];
  for (const u of units) {
    for (const t of u.topics) {
      const titleText = `${u.title} ${t.title} ${t.syllabusTag}`.toLowerCase();
      const bodyText = [
        t.intro,
        ...t.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.callout?.body || [])]),
        ...(t.formulas?.map((f) => `${f.label} ${f.latex}`) || []),
        ...t.pyqs.flatMap((p) => [p.question, ...p.answerBlocks]),
      ]
        .join(' ')
        .toLowerCase();
      let score = 0;
      for (const term of terms) {
        score += countOccurrences(titleText, term) * 8;
        score += Math.min(6, countOccurrences(bodyText, term)) * 2;
      }
      if (phrase.length >= 8 && (titleText.includes(phrase) || bodyText.includes(phrase))) {
        score += 40;
      }
      // The currently open unit is already sent in full; other units rank first,
      // but keep same-unit topics eligible at a discount for cross-references.
      if (excludeUnitId && u.id === excludeUnitId) score *= 0.35;
      if (score > 0) scored.push({ score, unit: u, topic: t });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  const chunks: string[] = [];
  let used = 0;
  for (const hit of scored.slice(0, 8)) {
    const text = serializeTopicFullContent(hit.unit, hit.topic);
    if (used + text.length > budgetChars && chunks.length > 0) {
      const room = budgetChars - used;
      if (room > 2500) chunks.push(text.slice(0, room) + '\n…[truncated]');
      break;
    }
    chunks.push(text);
    used += text.length;
    if (used >= budgetChars) break;
  }
  return chunks.join('\n\n---\n\n');
}
