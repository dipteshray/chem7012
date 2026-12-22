import React, { useMemo } from 'react';

declare global {
  interface Window {
    katex?: {
      renderToString: (tex: string, opts?: Record<string, unknown>) => string;
    };
  }
}

function renderLatex(tex: string, displayMode: boolean): string {
  if (typeof window !== 'undefined' && window.katex) {
    try {
      return window.katex.renderToString(tex, {
        displayMode,
        throwOnError: false,
        strict: false,
        trust: false, // Security hardened: disallow arbitrary raw HTML/URLs in KaTeX
      });
    } catch {
      // Fallback below
    }
  }
  return escapeHtml(
    tex
      .replace(/\\text\{([^}]*)\}/g, '$1')
      .replace(/\\mathbf\{([^}]*)\}/g, '$1')
      .replace(/\\ce\{([^}]*)\}/g, '$1')
      .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '($1)/($2)')
      .replace(/\\to/g, '→')
      .replace(/\\rightarrow/g, '→')
      .replace(/\\lambda/g, 'λ')
      .replace(/\\sigma/g, 'σ')
      .replace(/\\alpha/g, 'α')
      .replace(/\\beta/g, 'β')
      .replace(/\\gamma/g, 'γ')
      .replace(/\\Delta/g, 'Δ')
      .replace(/\\mu/g, 'μ')
      .replace(/\\pi/g, 'π')
      .replace(/\\times/g, '×')
      .replace(/\\pm/g, '±')
      .replace(/\\approx/g, '≈')
      .replace(/\\gg/g, '≫')
      .replace(/\\ll/g, '≪')
      .replace(/\\ge/g, '≥')
      .replace(/\\le/g, '≤')
      .replace(/\\infty/g, '∞')
  );
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatPlainSegment(plain: string): string {
  let out = escapeHtml(plain);
  // Explicit exam highlights ==text== (golden marker)
  out = out.replace(/==([^=]+)==/g, '<mark class="exam-hl">$1</mark>');
  // Explicit underline __text__
  out = out.replace(/__([^_]+)__/g, '<span class="exam-ul">$1</span>');
  // Bold key phrases with vibrant semantic color styling
  out = out.replace(/\*\*([^*]+)\*\*/g, (_, inner: string) => {
    const low = inner.toLowerCase();
    if (
      low.startsWith('step ') ||
      low.startsWith('case ') ||
      low.startsWith('stage ') ||
      low.startsWith('part ') ||
      low.startsWith('formula')
    ) {
      return `<strong class="kw-step">${inner}</strong>`;
    }
    if (
      low.includes('golden') ||
      low.includes('crucial') ||
      low.includes('exam') ||
      low.includes('trap') ||
      low.includes('warning') ||
      low.includes('forbidden') ||
      low.includes('never')
    ) {
      return `<strong class="kw-alert">${inner}</strong>`;
    }
    if (
      low.includes('example') ||
      low.includes('worked') ||
      low.includes('result') ||
      low.includes('conclusion') ||
      low.includes('advantage') ||
      low.includes('application')
    ) {
      return `<strong class="kw-emerald">${inner}</strong>`;
    }
    return `<strong class="kw-primary">${inner}</strong>`;
  });
  // Italic emphasis
  out = out.replace(/\*([^*]+)\*/g, '<em class="kw-em">$1</em>');
  // Inline code / literal values
  out = out.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
  return out;
}

function formatInlineMarkdown(text: string): string {
  const mathSlots: string[] = [];
  const regex = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;

  const tokenized = text.replace(regex, (_, displayTex?: string, inlineTex?: string) => {
    const idx = mathSlots.length;
    if (displayTex !== undefined) {
      const rendered = renderLatex(displayTex.trim(), true);
      mathSlots.push(`<div class="math-display-scroll">${rendered}</div>`);
    } else if (inlineTex !== undefined) {
      const rendered = renderLatex(inlineTex.trim(), false);
      mathSlots.push(`<span class="math-inline">${rendered}</span>`);
    }
    return `\u0000M${idx}\u0000`;
  });

  const formatted = formatPlainSegment(tokenized);
  return formatted.replace(/\u0000M(\d+)\u0000/g, (_, idxStr: string) => mathSlots[Number(idxStr)] || '');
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
