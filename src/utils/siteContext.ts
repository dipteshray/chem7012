import { UnitData } from '../types';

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

export function serializeUnitFullContent(unit: UnitData): string {
  const parts: string[] = [
    `UNIT ${unit.number}: ${unit.title}`,
    `Official CHEM7012 Syllabus: ${unit.syllabusScope}`,
  ];

  for (const t of unit.topics) {
    parts.push(`\n## SECTION ${t.number}: ${t.title} (★${t.stars})`);
    parts.push(`Intro: ${t.intro}`);
    for (const s of t.sections) {
      parts.push(`### ${s.heading}`);
      for (const p of s.paragraphs) parts.push(p);
      if (s.callout) {
        parts.push(`[${s.callout.title}]: ${s.callout.body.join(' ')}`);
      }
    }
    if (t.formulas?.length) {
      parts.push(
        'Formulas: ' + t.formulas.map((f) => `${f.label}: ${f.latex}`).join(' | ')
      );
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
      parts.push('Solved PYQs:');
      for (const q of t.pyqs) {
        parts.push(
          `Q [${q.marks}, ${q.years.join(', ')}]: ${q.question}\nAns: ${q.answerBlocks.join(' ')}`
        );
      }
    }
  }
  return parts.join('\n');
}

export function retrieveCrossSiteContext(
  units: UnitData[],
  query: string,
  excludeUnitId?: string
): string {
  const terms = query
    .toLowerCase()
    .replace(/[^a-z0-9\s]+/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 3);

  if (terms.length === 0) return '';

  const scored: { score: number; text: string }[] = [];

  for (const u of units) {
    if (excludeUnitId && u.id === excludeUnitId) continue;
    for (const t of u.topics) {
      const blob = [
        u.title,
        t.title,
        t.syllabusTag,
        t.intro,
        ...t.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.callout?.body || [])]),
        ...(t.formulas?.map((f) => `${f.label} ${f.latex}`) || []),
        ...t.pyqs.flatMap((p) => [p.question, ...p.answerBlocks]),
      ].join(' ');
      const lower = blob.toLowerCase();
      let score = 0;
      for (const term of terms) {
        if (lower.includes(term)) {
          score += t.title.toLowerCase().includes(term) ? 5 : 2;
        }
      }
      if (score > 0) {
        const excerpt = [
          `[Unit ${u.number} · Section ${t.number} ${t.title}]`,
          t.intro,
          ...t.sections.slice(0, 3).map((s) => `${s.heading}: ${s.paragraphs.join(' ')}`),
          t.formulas?.length
            ? `Formulas: ${t.formulas.map((f) => `${f.label} (${f.latex})`).join('; ')}`
            : '',
          t.pyqs.length
            ? `PYQs: ${t.pyqs
                .slice(0, 2)
                .map((p) => `${p.question} -> ${p.answerBlocks[0] || ''}`)
                .join(' | ')}`
            : '',
        ]
          .filter(Boolean)
          .join('\n');
        scored.push({ score, text: excerpt.slice(0, 4200) });
      }
    }
  }

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map((x) => x.text)
    .join('\n\n---\n\n');
}
