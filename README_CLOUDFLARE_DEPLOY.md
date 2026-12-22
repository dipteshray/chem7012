# CHEM7012 — Nuclear Analytical General (B.Sc. Chemistry NEP Sem VII · Univ. of Burdwan)

Complete interactive study notes & solved PYQ web app built for **Cloudflare Pages**.

## Option A — Fastest Deploy (30 Seconds · Direct Drag & Drop, Zero CLI Needed!)
1. Go to **Cloudflare Dashboard** → **Workers & Pages** → **Create** → **Pages** → **Direct Upload**.
2. Name your project (e.g. `chem7012-notes`).
3. Drag and drop the **`chem7012-cloudflare-dist/`** folder (or the `dist/` folder inside this ZIP) directly into the upload box and click **Deploy site**!
4. Your site is instantly live on `https://chem7012-notes.pages.dev` (mobile, tablet, and desktop ready!).

## Option B — Deploy via GitHub → Cloudflare Pages
1. Push this source folder to a GitHub repository.
2. In Cloudflare Pages, connect the repository and set:
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. Deploy! (`public/_redirects` and `wrangler.toml` are already preconfigured.)

## Option C — Deploy via Wrangler CLI
```bash
npx wrangler pages deploy dist --project-name chem7012-notes
```

## Included Features
- **100% Strict `CHEM7012` Syllabus Coverage** (all 8 Units, 60 Hours, 29 Topics — zero out-of-syllabus M.Sc. topics).
- **55 Solved Exam Questions** (42 real Burdwan 2020–2024 PYQs + 13 Model Expected questions for MSCH202 Units 1B, 6 & 8) with **dual `★–★★★★★` importance ratings**, exact years asked, repeat counts, step-by-step Python-verified math, and **Try Yourself (Blur)** self-testing.
- **11 High-DPI Cropped PDF Figures** (from your uploaded notes) + **12 Verified Web Images** with tap-to-zoom Lightbox.
- **6 Interactive Chemistry Labs** (SEMF & $Z^2/A$, Radioactive Equilibrium, Binomial→Poisson & Optimal Counting Time, Live TGA Explorer, Van Deemter Plotter, and Phosphate Glass Fertilizer Leaching pH & Weight Loss).
- **3 Reading Themes** (Paper Light / Midnight Lab Dark / Warm Sepia), **`Ctrl/Cmd + K` Instant Search**, **Quick Revision / PYQs-Only / Formula Sheet** view modes, **Print/Save PDF** mode, local mastery tracking, and **35 verified Indian YouTube & IIT/BARC/IGNOU/NPTEL PDF links**.
