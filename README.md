# CHEM7012 — Nuclear Analytical General (V4 Complete Notes, AI Study Tutor & Written Exam Grader)

> **B.Sc. (Hons.) Chemistry · NEP 2023–24 · Semester VII · The University of Burdwan**  
> Live Site: **[chem7012.pages.dev](https://chem7012.pages.dev/)**

A pure, self-contained, exam-scoring study platform built specifically for **CHEM7012 (Nuclear Analytical General)** under the **University of Burdwan B.Sc. Chemistry NEP 2023–24** syllabus. Every single syllabus line is written in clear, colour-coded Indian-English textbook prose with **55 fully solved Burdwan 2M–10M written PYQs**, **12 interactive concept animations**, **6 live visual labs**, a persistent **Study Pencil** highlighter/underline tool, an **Offline-First PWA**, an always-visible **AI Study Tutor Bot** (`100milionseek.top`), and an **AI Written Exam & Handwritten Photo/PDF Answer Grader** secured strictly via **Cloudflare Secrets**.

---

## V4 Highlights (100% Subjective 2M / 3M / 4M / 5M / 8M / 10M Exam Focused — Zero MCQs!)

- **Always-Visible Side AI Study Tutor Bot (`100milionseek.top` · `deepseek-v4.1-flash-free`):**
  - Automatically reads the **full verbatim content of whichever Unit/Page you currently have open** AND performs smart retrieval across **all 8 Units, 49 Topics & 55 PYQs** so you can ask any doubt about any page!
  - API key is stored **exclusively server-side** inside Cloudflare Pages Secrets (`HMS_API_KEY`) via `public/_worker.js` → `dist/_worker.js` (zero keys ever touch browser JS).
- **AI Written Exam Center & Multi-Page Photo / PDF Answer Grader:**
  - Generate realistic **25M / 50M / 75M** Burdwan written exam papers (Group A `2–3M`, Group B `4–5M`, Group C `6–10M`) either offline from the 55-question PYQ bank or freshly drafted by AI (`/api/exam`).
  - Submit **typed answers**, **per-question photos**, OR upload an **entire multi-page PDF / photo stack of handwritten answer sheets all at once** (auto-compressed client-side with `pdf.js` + Canvas) for simultaneous AI step-marking, rubric feedback, and weak-topic diagnosis (`/api/grade`).
- **Complete Subjective Exam Toolkit:**
  - **Marks & Type Filters + Examiner Marking Rubrics** (`2–3M`, `4–5M`, `6–10M` · Derivations, Numericals, Draw/Graph, Compare, Theory).
  - **13-Proof Interactive Derivation Trainer** (step-by-step reveal + algebraic hints).
  - **11 Changed-Numbers Dynamic Numerical Generators** (infinite Burdwan-style numerical variations with full unit-checked solutions).
  - **Night-Before-Exam Cram Sheet**, **Must-Draw Diagram Gallery** (including Glass Fertilizer pH & Weight Loss curves), **Tap-to-Reveal Recall Mode**, and **4-Deck Subjective Written Recall Cards**.
  - **Personal Study Notebook:** Bookmarks/Doubts, Margin Sticky Notes, Study Pencil highlights, Physical Constants Card, Offline Web Speech **Audio Read-Aloud**, Exam Countdown + Pomodoro Timer, and 1-Click JSON Backup/Sync.
- **Offline-First Installable PWA:** Includes `manifest.json`, `sw.js`, and app icons so notes, diagrams, and tools work offline on Android/iOS/Desktop.

---

## One-Time Setup for AI Tutor & AI Exam Grader (Cloudflare Secrets)

1. Deploy `CHEM7012_Pure_Notes_Cloudflare_Deploy.zip` (Direct Upload) **OR** connect this GitHub repo in **Cloudflare Pages** (`npm run build` → `dist`).
2. Open **Cloudflare Dashboard → Workers & Pages → `chem7012` → Settings → Variables and Secrets → Add**:
   - **Type:** `Secret` (Encrypted)
   - **Variable name:** `HMS_API_KEY`
   - **Value:** Your `hms-...` API key from `https://100milionseek.top`
   - *(Optional)* `HMS_MODEL` = `deepseek-v4.1-flash-free` (default)
3. Trigger a fresh deployment — `/api/health`, `/api/chat`, `/api/exam`, and `/api/grade` activate automatically with zero client-side key exposure!

---

## Local Development & Build

```bash
npm install
npm run dev      # Local frontend dev server
npm run build    # Builds production static bundle + _worker.js into dist/
```
