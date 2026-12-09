# RE Compass & RE Hub — High-Level Overview & 2027 Plans

A production-ready, deployable **Next.js (App Router) + TypeScript + Tailwind CSS** interactive 4:3 (`1440×1080`) presentation web application for **REI Philippines** members and **Tara Climate Foundation Philippines**.

## Features

- **Exact 6-Slide Structure & External-Safe Framing:** `#overview`, `#re-compass`, `#re-hub`, `#synergy`, `#plans-2027`, and `#collaboration` with all Bento cards visible simultaneously, `More Info →` modals, and slide-specific Speaker Notes (`N`).
- **Locked 4:3 Stage (`1440×1080`):** Proportional viewport scaling (`scale = Math.min(vw / 1440, vh / 1080)`) via `ResizeObserver`, `window.resize`, `orientationchange`, and multi-tick `fullscreenchange`.
- **REI Philippines Brand System:** Foundation Cream (`#FDF8F0`), Deep Navy Slate (`#192B41`), Global Blue (`#004FFF`), Climate Teal (`#015193`), Innovation Green (`#72D600`), Hillside Ochre (`#A67A41`), `Barlow` + `Nunito Sans` + `JetBrains Mono` Google Fonts, Consortium Gradient Strip, and top-right REI PH horizontal logo on every slide.
- **Interactive Controls & Persistence:**
  - Slide 1: Audience Lens filter.
  - Slide 2: Built-in RE Compass live demo screenshot, built-in QR code, editable/copyable/openable URL (`https://re-compass.vercel.app/`), and optional image replacement/reset.
  - Slide 3: April 2026 Laguna de Bay 3-photo collage with editable caption and optional per-photo replacement/reset.
  - Slide 4: Synergy flow & Landscape filter.
  - Slide 5: Dual Workstream & Horizon filters.
  - Slide 6: Auto-saved Live Discussion & Alignment Notes (`localStorage`).
- **Navigation & Print/PDF Export:** URL hash sync, keyboard shortcuts (`ArrowRight`/`Space`, `ArrowLeft`, `1`–`6`, `N`, `F`, `P`, `Esc`), and 4:3 Print/PDF mode (`?print=1`, `P` key, or Print/PDF button).

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build & Vercel Deployment

```bash
npm run build
npm start
```

Import this repository directly in [Vercel](https://vercel.com/new) — Next.js is auto-detected with zero additional configuration required.
