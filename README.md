# SnapCSS

**UI Screenshot → Clean HTML/CSS & Tailwind Component Converter**

**[Live App → snapcss-rho.vercel.app](https://snapcss-rho.vercel.app)** — No sign-in or API key required for visitors.

A warm, minimalist editorial portfolio tool built with Next.js (App Router), TypeScript, Tailwind CSS, CodeMirror, and the Google Gemini API (`gemini-3.5-flash-lite` / `gemini-3.8-flash`).

## Features

- **Drag, Drop, or Paste (`⌘V` / `Ctrl+V`)**: Upload PNG, JPG, or WebP UI screenshots (up to 4MB).
- **3 Instant Sample Presets**: Test *Pricing Card*, *Minimal Navbar*, and *Profile Badge* immediately with zero API calls.
- **Dual Output Modes**: Generate and switch between **Tailwind CSS** and scoped **Vanilla HTML + CSS**.
- **Sandboxed Live Preview**: Strictly isolated `<iframe sandbox="allow-scripts">` with Desktop / Tablet (`768px`) / Mobile (`375px`) viewports and `Preview` / `Original` / `Split` comparison modes.
- **Live Editable Code**: Warm editorial CodeMirror HTML editor with 300ms debounced live preview updates, one-click Copy, and standalone `.html` export.
- **Targeted Refinement**: Compact floating refine bar sends current code + natural-language instruction back to `/api/generate`.
- **Production Safeguards**: Server-only `GEMINI_API_KEY`, MIME and 4MB validation, markdown fence stripping, and an in-memory per-IP rate limiter (15 req/hr).

## Self-Hosting & Local Development *(Developers Only)*

> Visitors using the hosted app do **not** need an API key. The steps below are only if you want to run or host your own copy.

```bash
npm install
cp .env.example .env.local
# Add your GEMINI_API_KEY to .env.local (optional — sample presets work without a key)
npm run dev
```

### Deploying Your Own Copy to Vercel

1. Push or fork this repository on GitHub and import it in Vercel.
2. Add `GEMINI_API_KEY` under **Project Settings → Environment Variables**.
3. Deploy — `vercel.json` configures Next.js App Router and `/api/generate` automatically.