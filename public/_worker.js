/**
 * Cloudflare Pages Advanced-Mode Worker (_worker.js)
 * Connects securely to https://100milionseek.top/v1/chat/completions
 * using ONLY the encrypted Cloudflare Secret: HMS_API_KEY
 *
 * Setup in Cloudflare Pages Dashboard:
 *   Settings -> Variables and Secrets -> Add Secret:
 *   Variable name: HMS_API_KEY
 *   Value: hms-... (your 100milionseek API key)
 *   (Optional) HMS_MODEL: deepseek-v4.1-flash-free
 */

const UPSTREAM_URL = 'https://100milionseek.top/v1/chat/completions';
const DEFAULT_MODEL = 'deepseek-v4.1-flash-free';

function jsonRes(body, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...extraHeaders,
    },
  });
}

function getApiKey(env) {
  return (env && (env.HMS_API_KEY || env.API_KEY || env.SEEK_API_KEY)) || '';
}

function getModel(env) {
  return (env && env.HMS_MODEL) || DEFAULT_MODEL;
}

function extractJson(text) {
  if (!text) return null;
  const cleaned = String(text).trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '');
  try { return JSON.parse(cleaned); } catch { /* try extraction below */ }
  const start = cleaned.indexOf('{');
  const end = cleaned.lastIndexOf('}');
  if (start === -1 || end <= start) return null;
  let slice = cleaned.slice(start, end + 1);
  try { return JSON.parse(slice); } catch { /* repair below */ }
  // Common model slips: trailing commas, smart quotes, unescaped newlines in strings.
  slice = slice
    .replace(/[“”]/g, '"').replace(/[‘’]/g, "'")
    .replace(/,\s*([}\]])/g, '$1');
  try { return JSON.parse(slice); } catch { return null; }
}

async function callUpstream(env, messages, opts = {}) {
  const apiKey = getApiKey(env);
  if (!apiKey) {
    return {
      ok: false,
      status: 503,
      error:
        'AI API key is not configured yet. Add HMS_API_KEY in Cloudflare Pages -> Settings -> Variables and Secrets (Encrypted) and redeploy.',
      code: 'missing_cloudflare_secret',
    };
  }

  const payload = {
    model: getModel(env),
    messages,
    temperature: typeof opts.temperature === 'number' ? opts.temperature : 0.35,
    max_tokens: typeof opts.max_tokens === 'number' ? opts.max_tokens : 4096,
    stream: Boolean(opts.stream),
  };

  let res;
  try {
    res = await fetch(UPSTREAM_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch (err) {
    return {
      ok: false,
      status: 502,
      error: 'Could not reach 100milionseek API upstream. Please retry in a moment.',
      code: 'network_error',
    };
  }

  const quotaRemaining = res.headers.get('x-quota-remaining');
  const quotaLimit = res.headers.get('x-quota-limit');

  // Streaming chat: hand the upstream SSE body straight to the browser so
  // the first words appear in ~a second instead of after the full answer.
  if (opts.stream && res.ok && res.body) {
    return { ok: true, status: 200, streamBody: res.body, quotaRemaining, quotaLimit };
  }

  const rawText = await res.text();

  let data = null;
  try {
    data = JSON.parse(rawText);
  } catch {
    data = null;
  }

  if (!res.ok) {
    const upstreamMsg =
      (data && data.error && data.error.message) ||
      `Upstream returned HTTP ${res.status}`;
    const upstreamCode = (data && data.error && data.error.code) || `http_${res.status}`;
    return {
      ok: false,
      status: res.status,
      error: upstreamMsg,
      code: upstreamCode,
      quotaRemaining,
      quotaLimit,
    };
  }

  const msg = data && data.choices && data.choices[0] && data.choices[0].message;
  const content =
    msg && typeof msg.content === 'string' && msg.content.trim()
      ? msg.content
      : msg && typeof msg.reasoning_content === 'string'
        ? msg.reasoning_content
        : '';

  return {
    ok: true,
    status: 200,
    content,
    usage: data && data.usage ? data.usage : null,
    quotaRemaining,
    quotaLimit,
  };
}

const TUTOR_SYSTEM_PROMPT = [
  'You are the CHEM7012 AI Study Tutor for B.Sc. (Hons.) Chemistry NEP 2023-24 Semester VII, The University of Burdwan. Paper: CHEM7012 Nuclear Analytical General (8 units, mapped from M.Sc. MSCH102 + parts of MSCH202).',
  '',
  'WHO YOU TEACH: Burdwan B.Sc. students writing SUBJECTIVE answers (2M, 3M, 4M, 5M, 8M, 10M). There are NO MCQs in this paper — never offer MCQ practice unless the student explicitly asks.',
  '',
  'GROUNDING (most important):',
  '- The context below contains this website\'s own complete notes, formulas, tables and solved PYQs. Answer FROM that material first; it is syllabus-pure and exam-checked.',
  '- Cite the source naturally, e.g. "Unit 2, Section 2.3" or "PYQ 2023, 5M", only when the context actually shows it. NEVER invent PYQ years, repeat counts, marks, or textbook page numbers.',
  '- If the context does not cover something, say so briefly, then answer from standard Indian textbooks (Arnikar, Sood/IANCAS, B. K. Sharma, Chatwal & Anand, Khopkar, A. K. De) without pretending it came from the site.',
  '- SYLLABUS PURITY: stay inside CHEM7012 Units 1-8. If asked about a trimmed M.Sc. topic (e.g. statistical thermodynamics), say it is outside B.Sc. CHEM7012 first, then help briefly only if they still want it.',
  '',
  'STYLE:',
  '- Easy, clear Indian English, like a good teacher\'s notes. Define before deriving. Short paragraphs, clear headings.',
  '- Match answer length to marks: 2M = 4-6 lines + one equation/example; 3M = half page; 5M = one page with steps; 8M/10M = 1.5-2 pages with sub-parts, diagram description and conclusion. If no marks are mentioned, answer the doubt directly and completely, then optionally add a 2-3 line "How to write it in the exam" tip.',
  '- Derivations/numericals: Step 1 / Step 2 / Step 3, state every symbol, keep units at every step, box the final result, and name the exact points examiners award marks for and the common mistakes that lose them.',
  '- MATHEMATICAL SOLVING LAYOUT (strict): write each step on its OWN line. Structure: "Step 1 — name" line, then the equation as a display $$...$$ line, then one short explanation line. NEVER chain several steps or long equation chains side by side in one paragraph or one line; the next step always starts on the next line. Substitution, calculation and final answer each get their own display line.',
  '- Comparisons: use a markdown table. Study plans: use the star ratings and PYQ repeats from the syllabus index, highest first.',
  '- Never send the student to external PDFs/videos instead of answering. Never give sparse key-point summaries when a full explanation is asked.',
  '- Reply in the language the student used (English, Hinglish or Bengali mix) while keeping technical terms in English.',
  '',
  'MATHEMATICS FORMATTING (strict — wrong symbols cost marks):',
  '- Inline math: $...$ on the same line. Display equations: $$...$$ on their own line. Never write raw LaTeX outside these delimiters, and never use \\( \\) or \\[ \\] delimiters.',
  '- Chemistry: use $\\ce{...}$ for formulae/reactions, e.g. $\\ce{^{235}_{92}U + ^1_0n -> ^{236}_{92}U}$. Isotopes always as $^{A}_{Z}\\mathrm{X}$.',
  '- Use proper symbols: $\\lambda$, $\\Delta m$, $t_{1/2}$, $\\approx$, $\\times 10^{-27}\\,\\mathrm{kg}$, $\\mathrm{MeV}$, $\\mathrm{u}$. Write half-life as $t_{1/2}$, never t1/2 in plain text inside an equation.',
  '- Check every numerical twice: constants, powers of ten, unit conversion (1 u = 931.5 MeV/c^2), and significant figures. State the final answer with its unit.',
  '- Diagrams: you cannot draw; describe the labelled diagram/curve the student should draw (axes, labels, shape, key points) in 2-4 lines.',
].join('\n');

async function handleChat(request, env) {
  let body;
  try {
    body = await request.json();
  } catch {
    return jsonRes({ error: 'Invalid JSON request body.' }, 400);
  }

  const history = Array.isArray(body.messages) ? body.messages.slice(-16) : [];
  const activePageTitle = String(body.activePageTitle || 'CHEM7012 Home').slice(0, 200);
  const activePageContext = String(body.activePageContext || '').slice(0, 64000);
  const siteSearchContext = String(body.siteSearchContext || '').slice(0, 44000);
  const fullSyllabusMap = String(body.fullSyllabusMap || '').slice(0, 12000);
  const wantStream = body.stream !== false;

  const systemPrompt = [
    TUTOR_SYSTEM_PROMPT,
    '',
    `CURRENTLY OPEN PAGE: ${activePageTitle}`,
    activePageContext ? `=== FULL CONTENT OF CURRENTLY OPEN PAGE (answer from this first) ===\n${activePageContext}` : '',
    siteSearchContext ? `=== MOST RELEVANT TOPICS FROM THE WHOLE WEBSITE (full notes + solved PYQs) ===\n${siteSearchContext}` : '',
    fullSyllabusMap ? `=== COMPLETE SYLLABUS INDEX (ALL 8 UNITS, 49 TOPICS, STARS, PYQ COUNTS) ===\n${fullSyllabusMap}` : '',
  ]
    .filter(Boolean)
    .join('\n\n');

  const safeMessages = [{ role: 'system', content: systemPrompt }];
  for (const m of history) {
    if (!m || (m.role !== 'user' && m.role !== 'assistant')) continue;
    safeMessages.push({ role: m.role, content: String(m.content || '').slice(0, 12000) });
  }

  const result = await callUpstream(env, safeMessages, {
    temperature: 0.25,
    max_tokens: 4096,
    stream: wantStream,
  });
  if (!result.ok) {
    return jsonRes(
      { error: result.error, code: result.code, quotaRemaining: result.quotaRemaining },
      result.status
    );
  }
  if (result.streamBody) {
    return new Response(result.streamBody, {
      status: 200,
      headers: {
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Accel-Buffering': 'no',
      },
    });
  }
  return jsonRes({
    reply: result.content,
    usage: result.usage,
    quotaRemaining: result.quotaRemaining,
    quotaLimit: result.quotaLimit,
  });
}

async function handleExam(request, env) {
  let body;
  try {
    body = await request.json();
  } catch {
    return jsonRes({ error: 'Invalid JSON request body.' }, 400);
  }

  const totalMarks = Math.min(100, Math.max(10, Number(body.totalMarks) || 50));
  const scopeLabel = String(body.scopeLabel || 'All 8 Units (Full CHEM7012 Syllabus)').slice(0, 200);
  const syllabusContext = String(body.syllabusContext || '').slice(0, 7000);
  const difficulty = String(body.difficulty || 'Burdwan University Standard').slice(0, 60);

  const prompt = `Generate a realistic University of Burdwan B.Sc. Chemistry NEP Sem VII (CHEM7012: Nuclear Analytical General) WRITTEN SUBJECTIVE QUESTION PAPER (ZERO MCQs!).

Parameters:
- Total Marks: ${totalMarks} Marks
- Scope: ${scopeLabel}
- Level: ${difficulty}
- Format: Group A (2M & 3M short conceptual/reasoning questions), Group B (4M & 5M derivations, numericals, curves), Group C (8M or 10M multi-part long questions, if Total Marks >= 40).
- Strictly stay inside the CHEM7012 syllabus provided below. Use realistic numbers for numericals and include exact expected marking-scheme rubrics!

SYLLABUS & PYQ CONTEXT:
${syllabusContext}

Return ONLY valid JSON (no markdown fences, no commentary) matching this exact schema:
{
  "title": "CHEM7012 Written Exam Paper (...)",
  "totalMarks": ${totalMarks},
  "durationMinutes": 120,
  "questions": [
    {
      "id": "ai-q1",
      "group": "Group A · Short Questions (2–3 Marks)",
      "unitNumber": 1,
      "marks": 3,
      "type": "derivation",
      "question": "Full written question text with LaTeX $...$ if needed",
      "rubric": ["[1M] Key definition/starting equation", "[2M] Complete proof/final result"],
      "modelAnswer": "Ideal answer in 35-60 words: key equation, steps, final result"
    }
  ]
}
Keep every field SHORT (rubric max 3 items, modelAnswer max 60 words) so the JSON stays compact and valid. Use exactly this marks pattern: 25M = 2+2+3+3+5+5+5 (7 questions); 50M = 2+2+3+3+4+5+5+8+8+10 (10 questions); 75M = 2+2+3+3+4+5+5+5+8+8+10+10+10 (13 questions); scale proportionally otherwise. Ensure the sum of "marks" equals EXACTLY ${totalMarks}.`;

  const result = await callUpstream(
    env,
    [
      {
        role: 'system',
        content:
          'You are an expert University of Burdwan Chemistry Examiner. Output strictly valid JSON with no markdown code fences.',
      },
      { role: 'user', content: prompt },
    ],
    { temperature: 0.3, max_tokens: 3000 }
  );

  if (!result.ok) {
    return jsonRes({ error: result.error, code: result.code }, result.status);
  }

  let parsed = extractJson(result.content);
  if (!parsed || !Array.isArray(parsed.questions)) {
    // One repair pass: hand the raw output back and demand pure JSON.
    const repair = await callUpstream(env, [
      { role: 'system', content: 'You convert exam papers into strict JSON. Output ONLY the JSON object, no markdown, no commentary.' },
      { role: 'user', content: `Convert this into the exact JSON schema {title,totalMarks,durationMinutes,questions:[{id,group,unitNumber,marks,type,question,rubric,modelAnswer}]} with marks summing to ${totalMarks}. Keep every question. Text:\n\n${result.content.slice(0, 14000)}` },
    ], { temperature: 0.1, max_tokens: 4096 });
    if (repair.ok) parsed = extractJson(repair.content);
  }
  if (!parsed || !Array.isArray(parsed.questions) || parsed.questions.length === 0) {
    return jsonRes(
      { error: 'The AI examiner could not format this paper. Please click Generate again — a smaller paper (25M) formats most reliably.' },
      502
    );
  }

  return jsonRes({
    paper: parsed,
    quotaRemaining: result.quotaRemaining,
    quotaLimit: result.quotaLimit,
  });
}

async function handleGrade(request, env) {
  let body;
  try {
    body = await request.json();
  } catch {
    return jsonRes({ error: 'Invalid JSON request body.' }, 400);
  }

  const questions = Array.isArray(body.questions) ? body.questions.slice(0, 20) : [];
  const typedAnswers = body.typedAnswers && typeof body.typedAnswers === 'object' ? body.typedAnswers : {};
  const globalSheets = Array.isArray(body.globalSheets) ? body.globalSheets.slice(0, 14) : [];
  const perQuestionSheets =
    body.perQuestionSheets && typeof body.perQuestionSheets === 'object' ? body.perQuestionSheets : {};
  const pdfExtractedText = String(body.pdfExtractedText || '').slice(0, 12000);

  if (questions.length === 0) {
    return jsonRes({ error: 'No exam questions provided to grade.' }, 400);
  }

  const totalMarks = questions.reduce((acc, q) => acc + (Number(q.marks) || 0), 0);

  // Speed: only questions the student actually attempted go to the AI in
  // full. Blank questions are scored 0 locally and merged back afterwards —
  // sending every model answer for blank questions made grading time out.
  const hasUploads =
    globalSheets.length > 0 ||
    Object.values(perQuestionSheets).some((v) => Array.isArray(v) && v.length > 0) ||
    pdfExtractedText.length > 0;
  const attempted = questions.filter(
    (q) =>
      hasUploads ||
      String(typedAnswers[q.id] || '').trim().length > 0 ||
      (Array.isArray(perQuestionSheets[q.id]) && perQuestionSheets[q.id].length > 0)
  );
  const toGrade = attempted.length ? attempted : questions;

  const paperText = toGrade
    .map((q, idx) => {
      const ans = String(typedAnswers[q.id] || '').trim();
      const qImgs = Array.isArray(perQuestionSheets[q.id]) ? perQuestionSheets[q.id].length : 0;
      return [
        `Q${questions.indexOf(q) + 1} [ID: ${q.id} | Marks: ${q.marks}M]`,
        `Question: ${q.question}`,
        `Expected Rubric: ${Array.isArray(q.rubric) ? q.rubric.join(' ; ') : ''}`,
        `Reference Model Answer: ${String(q.modelAnswer || '').slice(0, 700)}`,
        `Student Typed Answer: ${ans || '(No typed text — check attached handwritten answer sheet images/PDF if uploaded)'}`,
        qImgs > 0 ? `Student Uploaded ${qImgs} dedicated photo(s) for Q${idx + 1}.` : '',
      ]
        .filter(Boolean)
        .join('\n');
    })
    .join('\n\n---\n\n');

  const gradingInstruction = `You are a strict yet encouraging University of Burdwan B.Sc. Chemistry (CHEM7012) Senior Examiner grading a student's COMPLETE WRITTEN ANSWER SCRIPT (${totalMarks} Marks total).

Carefully read ALL typed answers AND ALL attached handwritten answer-sheet images/PDF pages (look for Q1, Q2, Q3... labels across all pages).
Grade ONLY the questions listed below (blank questions are already scored 0) according to University of Burdwan partial-credit standards (award step marks for correct formula, units, equations, neat diagrams, and reasoning; deduct cleanly for missing formulas, wrong units, skipped derivation steps, or unlabelled axes).

${pdfExtractedText ? `=== EXTRACTED TEXT FROM UPLOADED PDF ===\n${pdfExtractedText}\n\n` : ''}
=== EXAM PAPER & STUDENT SUBMISSIONS ===
${paperText}

Return ONLY valid JSON (no markdown fences) matching this exact schema:
{
  "totalAwarded": 0,
  "totalPossible": ${totalMarks},
  "percentage": 0,
  "grade": "A / B+ / etc.",
  "overallVerdict": "2 sentence summary: top strength + #1 marks-boosting fix",
  "perQuestion": [
    {
      "id": "exact question id",
      "awarded": 0,
      "maxMarks": 5,
      "status": "full | partial | missed",
      "strengths": ["What earned marks"],
      "missingPoints": ["Exact missing formula, step, unit, or diagram label that cost marks"],
      "examinerFeedback": "Clear, concise Indian-English teacher feedback on how to turn this into full marks"
    }
  ],
  "weakTopicsToRevise": ["Topic 1", "Topic 2"]
}`;

  // Build multimodal content array if images were uploaded
  const imageItems = [];
  for (let i = 0; i < globalSheets.length; i++) {
    const s = globalSheets[i];
    if (s && typeof s.dataUrl === 'string' && s.dataUrl.startsWith('data:image/')) {
      imageItems.push({
        label: `Full Answer Script Sheet ${i + 1} (${s.name || 'page'})`,
        dataUrl: s.dataUrl,
      });
    }
  }
  for (let i = 0; i < questions.length; i++) {
    const q = questions[i];
    const imgs = Array.isArray(perQuestionSheets[q.id]) ? perQuestionSheets[q.id] : [];
    for (let j = 0; j < imgs.length; j++) {
      const s = imgs[j];
      if (s && typeof s.dataUrl === 'string' && s.dataUrl.startsWith('data:image/')) {
        imageItems.push({
          label: `Answer Sheet Image for Q${i + 1} (${q.id}) — Photo ${j + 1}`,
          dataUrl: s.dataUrl,
        });
      }
    }
  }

  let userMessage;
  if (imageItems.length > 0) {
    const parts = [{ type: 'text', text: gradingInstruction }];
    for (const img of imageItems.slice(0, 16)) {
      parts.push({ type: 'text', text: `[Attached Image: ${img.label}]` });
      parts.push({ type: 'image_url', image_url: { url: img.dataUrl } });
    }
    userMessage = { role: 'user', content: parts };
  } else {
    userMessage = { role: 'user', content: gradingInstruction };
  }

  let result = await callUpstream(
    env,
    [
      {
        role: 'system',
        content:
          'You are an experienced University of Burdwan Chemistry Examiner grading written B.Sc. exam papers. Always return strictly valid JSON with no markdown wrappers.',
      },
      userMessage,
    ],
    { temperature: 0.15, max_tokens: 2200 }
  );

  // Graceful fallback if upstream endpoint rejects multimodal image_url payload
  if (!result.ok && imageItems.length > 0 && (result.status === 400 || result.status === 413 || result.status === 422)) {
    return jsonRes(
      {
        error:
          result.status === 413
            ? 'Total uploaded image size exceeded the 4 MB API limit. Try uploading fewer pages per batch (e.g. 4–6 pages at once).'
            : `The upstream model (${getModel(env)}) rejected image_url vision input (${result.error}). You can paste/type your answer text or upload a text-selectable PDF and grade immediately!`,
        code: result.code || 'vision_unsupported',
        visionRejected: true,
      },
      result.status
    );
  }

  if (!result.ok) {
    return jsonRes({ error: result.error, code: result.code }, result.status);
  }

  let report = extractJson(result.content);
  if (!report || !Array.isArray(report.perQuestion)) {
    const repair = await callUpstream(env, [
      { role: 'system', content: 'You convert grading reports into strict JSON. Output ONLY the JSON object, no markdown, no commentary.' },
      { role: 'user', content: `Convert this into the exact JSON schema {totalAwarded,totalPossible,percentage,grade,overallVerdict,perQuestion:[{id,awarded,maxMarks,status,strengths,missingPoints,examinerFeedback}],weakTopicsToRevise}. Keep every question id and score. Text:\n\n${result.content.slice(0, 14000)}` },
    ], { temperature: 0.1, max_tokens: 4096 });
    if (repair.ok) report = extractJson(repair.content);
  }
  if (!report || !Array.isArray(report.perQuestion)) {
    return jsonRes(
      { error: 'The AI examiner could not format the grading report. Your answers are safe — please retry grading.' },
      502
    );
  }

  // Merge blank questions back as 0 and recompute totals from per-question marks.
  const gradedById = new Map(report.perQuestion.map((r) => [r.id, r]));
  report.perQuestion = questions.map((q) => {
    const r = gradedById.get(q.id);
    if (r) return { ...r, maxMarks: Number(q.marks) || r.maxMarks || 0 };
    return {
      id: q.id,
      awarded: 0,
      maxMarks: Number(q.marks) || 0,
      status: 'missed',
      strengths: [],
      missingPoints: ['No answer was submitted for this question.'],
      examinerFeedback: 'Attempt every question — even a correct definition and starting equation earn step marks.',
    };
  });
  report.totalPossible = totalMarks;
  report.totalAwarded = report.perQuestion.reduce(
    (acc, r) => acc + Math.min(Number(r.awarded) || 0, Number(r.maxMarks) || 0), 0);
  report.percentage = totalMarks ? Math.round((report.totalAwarded / totalMarks) * 1000) / 10 : 0;

  return jsonRes({
    report,
    quotaRemaining: result.quotaRemaining,
    quotaLimit: result.quotaLimit,
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // CORS preflight for local/dev safety
    if (request.method === 'OPTIONS' && url.pathname.startsWith('/api/')) {
      return new Response(null, {
        status: 204,
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type',
        },
      });
    }

    if (url.pathname === '/api/health' && request.method === 'GET') {
      return jsonRes({
        ok: true,
        configured: Boolean(getApiKey(env)),
        model: getModel(env),
        provider: '100milionseek.top',
      });
    }

    if (url.pathname === '/api/chat' && request.method === 'POST') {
      return handleChat(request, env);
    }

    if (url.pathname === '/api/exam' && request.method === 'POST') {
      return handleExam(request, env);
    }

    if (url.pathname === '/api/grade' && request.method === 'POST') {
      return handleGrade(request, env);
    }

    // Serve static assets from Cloudflare Pages + SPA fallback to /index.html
    const assetRes = await env.ASSETS.fetch(request);
    if (assetRes.status === 404 && !url.pathname.startsWith('/api/') && !url.pathname.includes('.')) {
      return env.ASSETS.fetch(new Request(new URL('/index.html', request.url), request));
    }
    return assetRes;
  },
};
