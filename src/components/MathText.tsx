import React, { useMemo } from 'react';

declare global {
  interface Window {
    katex?: {
      renderToString: (tex: string, opts?: Record<string, unknown>) => string;
    };
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Unicode symbols models emit (…, α, →) become KaTeX commands, not parse errors. */
function sanitizeTex(tex: string): string {
  return tex
    .replace(/…/g, '\\dots ')
    .replace(/\.\.\./g, '\\dots ')
    .replace(/α/g, '\\alpha ').replace(/β/g, '\\beta ').replace(/γ/g, '\\gamma ')
    .replace(/λ/g, '\\lambda ').replace(/μ/g, '\\mu ').replace(/σ/g, '\\sigma ')
    .replace(/Δ/g, '\\Delta ').replace(/π/g, '\\pi ').replace(/ν/g, '\\nu ')
    .replace(/→/g, '\\rightarrow ').replace(/←/g, '\\leftarrow ')
    .replace(/≈/g, '\\approx ').replace(/×/g, '\\times ').replace(/±/g, '\\pm ')
    .replace(/≤/g, '\\le ').replace(/≥/g, '\\ge ').replace(/∞/g, '\\infty ')
    .replace(/·/g, '\\cdot ').replace(/−/g, '-')
    .replace(/²/g, '^2').replace(/³/g, '^3').replace(/⁴/g, '^4')
    .replace(/₁/g, '_1').replace(/₂/g, '_2').replace(/₃/g, '_3')
    .replace(/\\dfrac/g, '\\frac').replace(/\\tfrac/g, '\\frac');
}

/** Readable plain-text form of LaTeX when KaTeX is unavailable or fails. */
function plainTex(tex: string): string {
  return tex
    .replace(/\\text\{([^}]*)\}/g, '$1')
    .replace(/\\mathrm\{([^}]*)\}/g, '$1')
    .replace(/\\mathbf\{([^}]*)\}/g, '$1')
    .replace(/\\ce\{([^}]*)\}/g, '$1')
    .replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '($1)/($2)')
    .replace(/\\sqrt\{([^{}]*)\}/g, '√($1)')
    .replace(/\\rightarrow/g, '→').replace(/\\leftarrow/g, '←').replace(/\\to\b/g, '→')
    .replace(/\\lambda/g, 'λ').replace(/\\sigma/g, 'σ').replace(/\\alpha/g, 'α')
    .replace(/\\beta/g, 'β').replace(/\\gamma/g, 'γ').replace(/\\Delta/g, 'Δ')
    .replace(/\\mu/g, 'μ').replace(/\\pi/g, 'π').replace(/\\nu/g, 'ν')
    .replace(/\\times/g, '×').replace(/\\pm/g, '±').replace(/\\approx/g, '≈')
    .replace(/\\gg/g, '≫').replace(/\\ll/g, '≪').replace(/\\ge/g, '≥')
    .replace(/\\le/g, '≤').replace(/\\infty/g, '∞').replace(/\\cdot/g, '·')
    .replace(/\\dots/g, '…').replace(/\\,/g, ' ').replace(/\\;/g, ' ')
    .replace(/\\sim/g, '~').replace(/\\longrightarrow/g, '→')
    .replace(/[{}\\]/g, '')
    .replace(/_([0-9])/g, (_, d: string) => '₀₁₂₃₄₅₆₇₈₉'[Number(d)])
    .replace(/\^([0-9]+)/g, (_, ds: string) =>
      ds.split('').map((d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)]).join(''))
    .replace(/_([a-zA-Z])/g, '$1');
}

function renderLatex(tex: string, displayMode: boolean): string {
  const clean = sanitizeTex(tex.trim());
  if (typeof window !== 'undefined' && window.katex) {
    try {
      const html = window.katex.renderToString(clean, {
        displayMode,
        throwOnError: true,
        strict: false,
        trust: false,
      });
      if (!html.includes('katex-error')) return html;
    } catch {
      /* readable fallback below — never show a red parse error */
    }
  }
  return `<span class="math-fallback">${escapeHtml(plainTex(clean))}</span>`;
}

/** Strip markdown/LaTeX markers for plain-text contexts (search, titles). */
export function stripMarkdown(text: string): string {
  return text
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, t: string) => plainTex(t))
    .replace(/\$([^$\n]+?)\$/g, (_, t: string) => plainTex(t))
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/==([^=]+)==/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function formatPlainSegment(plain: string): string {
  let out = escapeHtml(plain);
  out = out.replace(/==([^=]+)==/g, '<mark class="exam-hl">$1</mark>');
  out = out.replace(/__([^_]+)__/g, '<span class="exam-ul">$1</span>');
  out = out.replace(/\*\*([^*]+)\*\*/g, (_, inner: string) => {
    const low = inner.toLowerCase();
    if (/^(step|case|stage|part|formula)/.test(low)) return `<strong class="kw-step">${inner}</strong>`;
    if (/(golden|crucial|exam|trap|warning|forbidden|never)/.test(low)) return `<strong class="kw-alert">${inner}</strong>`;
    if (/(example|worked|result|conclusion|advantage|application)/.test(low)) return `<strong class="kw-emerald">${inner}</strong>`;
    return `<strong class="kw-primary">${inner}</strong>`;
  });
  out = out.replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em class="kw-em">$2</em>');
  out = out.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
  return out;
}

const MATH_RE = /\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)|\$([^$\n]+?)\$/g;

function formatInlineMarkdown(text: string): string {
  const mathSlots: string[] = [];
  const tokenized = text.replace(
    MATH_RE,
    (whole, displayTex?: string, bracketTex?: string, parenTex?: string, inlineTex?: string) => {
      const display = displayTex ?? bracketTex;
      const inline = parenTex ?? inlineTex;
      const candidate = (display ?? inline ?? '').trim();
      // Guard against currency-like "$5 and $10" being eaten as math.
      if (!candidate) return whole;
      if (/^[\d.,\s]+$/.test(candidate)) return candidate;
      const idx = mathSlots.length;
      if (display !== undefined || candidate.length > 36) {
        // Long equations get their own line instead of clipping sideways.
        mathSlots.push(`<div class="math-display-scroll">${renderLatex(display ?? inline ?? '', true)}</div>`);
      } else {
        mathSlots.push(`<span class="math-inline">${renderLatex(inline ?? '', false)}</span>`);
      }
      return `\u0000M${idx}\u0000`;
    }
  );
  const formatted = formatPlainSegment(tokenized);
  return formatted.replace(/\u0000M(\d+)\u0000/g, (_, i: string) => mathSlots[Number(i)] || '');
}

export const MathText: React.FC<{ text: string; className?: string; katexReady?: boolean }> = ({
  text,
  className = '',
  katexReady,
}) => {
  const html = useMemo(() => formatInlineMarkdown(text), [text, katexReady]);
  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
};

export const FormulaBlock: React.FC<{ latex: string; katexReady?: boolean }> = ({
  latex,
  katexReady,
}) => {
  const html = useMemo(() => renderLatex(latex, true), [latex, katexReady]);
  return <div className="math-display-scroll" dangerouslySetInnerHTML={{ __html: html }} />;
};

/** Block markdown for AI replies: headings, tables, lists, quotes, rules,
 *  code fences — with the same KaTeX math handling inline. */
function renderMarkdownBlocks(md: string): string {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const out: string[] = [];
  let i = 0;
  const isTableSep = (s: string) => /^\s*\|?[\s:|-]+\|?\s*$/.test(s) && s.includes('-');
  const splitRow = (s: string) => s.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());

  while (i < lines.length) {
    const trimmed = lines[i].trim();
    if (!trimmed) { i++; continue; }

    if (trimmed.startsWith('```')) {
      const buf: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) buf.push(lines[i++]);
      i++;
      out.push(`<pre class="md-code">${escapeHtml(buf.join('\n'))}</pre>`);
      continue;
    }
    const heading = trimmed.match(/^(#{1,4})\s+(.*)$/);
    if (heading) {
      const level = Math.min(5, heading[1].length + 1);
      out.push(`<h${level} class="md-h">${formatInlineMarkdown(heading[2])}</h${level}>`);
      i++;
      continue;
    }
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) { out.push('<hr class="md-hr" />'); i++; continue; }

    if (trimmed.includes('|') && i + 1 < lines.length && isTableSep(lines[i + 1])) {
      const head = splitRow(trimmed);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].includes('|') && lines[i].trim()) {
        rows.push(splitRow(lines[i++]));
      }
      out.push(
        `<div class="table-wrap"><table class="study-table"><thead><tr>${head
          .map((c) => `<th>${formatInlineMarkdown(c)}</th>`).join('')}</tr></thead><tbody>${rows
          .map((r) => `<tr>${head.map((_, ci) => `<td>${formatInlineMarkdown(r[ci] || '')}</td>`).join('')}</tr>`)
          .join('')}</tbody></table></div>`
      );
      continue;
    }

    if (/^>\s?/.test(trimmed)) {
      const buf: string[] = [];
      while (i < lines.length && /^>\s?/.test(lines[i].trim())) {
        buf.push(lines[i++].trim().replace(/^>\s?/, ''));
      }
      out.push(`<blockquote class="md-quote">${formatInlineMarkdown(buf.join(' '))}</blockquote>`);
      continue;
    }

    if (/^[-*+]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*+]\s+/.test(lines[i].trim())) {
        items.push(lines[i++].trim().replace(/^[-*+]\s+/, ''));
      }
      out.push(`<ul class="md-list">${items.map((it) => `<li>${formatInlineMarkdown(it)}</li>`).join('')}</ul>`);
      continue;
    }
    if (/^\d+[.)]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+[.)]\s+/.test(lines[i].trim())) {
        items.push(lines[i++].trim().replace(/^\d+[.)]\s+/, ''));
      }
      out.push(`<ol class="md-list">${items.map((it) => `<li>${formatInlineMarkdown(it)}</li>`).join('')}</ol>`);
      continue;
    }

    const buf: string[] = [trimmed];
    i++;
    while (i < lines.length) {
      const next = lines[i].trim();
      if (!next || /^(#{1,4}\s|[-*+]\s|\d+[.)]\s|>\s|```)/.test(next)) break;
      if (next.includes('|') && i + 1 < lines.length && isTableSep(lines[i + 1])) break;
      buf.push(next);
      i++;
    }
    out.push(`<p>${formatInlineMarkdown(buf.join(' '))}</p>`);
  }
  return out.join('\n');
}

export const MarkdownText: React.FC<{ text: string; className?: string; katexReady?: boolean }> = ({
  text,
  className = '',
  katexReady,
}) => {
  const html = useMemo(() => renderMarkdownBlocks(text), [text, katexReady]);
  return <div className={`md-body ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
};
