# Technical Plan & Antigravity Skills Verification

> **Phase 01 Deliverable** | Architecture, Motion Engineering, Accessibility, Performance & Verified Skill Mapping

---

## 1. Recommended Technology Stack

The workspace currently contains documentation, reference media, and raw asset sheets—no application code or `package.json` exists yet. Based on `docs/architecture.md`, `docs/animations.md`, and performance/SEO requirements:

| Layer | Recommended Choice | Version Strategy | Reasoning |
|---|---|---|---|
| **Framework** | **Next.js (App Router)** + **React** + **TypeScript** | Next.js 15/16 (Node `v24.20.0` installed locally) | Matches `docs/architecture.md`; provides static/hybrid SSR for SEO metadata, built-in `next/font` zero-CLS webfont loading, clean route support if optional `/projects/[slug]` views are approved, and effortless Vercel deployment. |
| **Styling** | **Tailwind CSS v4** + CSS Custom Properties | `@tailwindcss/postcss` / v4 | Matches `docs/architecture.md`; enables design tokens (`--color-paper: #F8F1E8`, `--color-sakura: #D56B6B`, etc.) to stay 1:1 with `docs/design.md` while keeping bundle size minimal. |
| **Scroll Animation** | **GSAP** + **ScrollTrigger** + **`@gsap/react`** | GSAP 3.12+ (all plugins free) | Authoritative engine per `docs/animations.md` and `gsap-web` skill. `useGSAP()` handles React 19 StrictMode cleanup and `gsap.matchMedia()` responsive breakpoints cleanly. |
| **Smooth Scrolling** | **Lenis** (`lenis`) | Latest stable | Matches `docs/animations.md` & `24-lenis`. Scrolls native `document` without hijack containers, avoiding `scrollerProxy` pin bugs. |
| **Icons** | **Lucide React** (`lucide-react`) + Custom Brand SVGs | Latest stable | Thin-stroke UI icons (`GraduationCap`, `MapPin`, `Mail`, `ArrowUpRight`, `ArrowDown`) plus crisp inline SVG icons for GitHub and LinkedIn to match the mockup's exact glyphs. |
| **Avoided Dependencies** | Skip `framer-motion`, `three`, `lottie-react` (for MVP) | — | Prevents overlapping animation controllers (`rules.md` / `docs/animations.md`: *"Avoid overlapping animation responsibilities"*). CSS/GSAP handles ink wipes, hover sweeps, and Canvas handles petals cleanly without +100KB of extra motion runtime. |

---

## 2. Smooth Scroll & GSAP Synchronization Architecture

Per `gsap-web/references/scrolltrigger-lenis.md`, pairing Lenis with ScrollTrigger requires **one unified animation loop**. Running Lenis's own `requestAnimationFrame` alongside GSAP's ticker causes ScrollTrigger position drift and pin jitter.

### Canonical Synchronization Pattern
- Initialize `Lenis({ duration: 1.15, smoothWheel: true })` inside a client `<SmoothScrollProvider />` **only when** `window.matchMedia('(prefers-reduced-motion: reduce)').matches` is `false` (and optionally lighter/disabled on touch devices where native momentum scrolling is superior).
- Subscribe ScrollTrigger updates: `lenis.on('scroll', ScrollTrigger.update)`.
- Drive Lenis from GSAP's ticker (converting GSAP seconds → Lenis milliseconds):
  `const update = (time: number) => lenis.raf(time * 1000); gsap.ticker.add(update);`
- Disable catch-up lag smoothing: `gsap.ticker.lagSmoothing(0)`.
- Intercept `#about`, `#projects`, `#contact` anchor clicks via `lenis.scrollTo(target, { offset: ... })`.
- Cleanup on unmount: `gsap.ticker.remove(update); lenis.destroy();`.
- Call `ScrollTrigger.refresh()` after `document.fonts.ready` and critical hero image decoding settle so trigger coordinates never misalign.

---

## 3. Component & Section Architecture

Adapting `docs/architecture.md` cleanly to App Router (`src/`):

```text
src/
├── app/
│   ├── layout.tsx              # Fonts (Cormorant Garamond / Playfair + Newsreader + Inter + Noto Serif JP), paper texture, SmoothScrollProvider
│   ├── page.tsx                # Single continuous portfolio composition matching approved-portfolio.png
│   └── globals.css             # Design tokens (#F8F1E8, #E6D8CC, #2B2B2B, #111010, #D56B6B, #77716B), ink-mask keyframes, typography utilities
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          # Top-right minimal nav (Home, Projects, About, Contact) + GitHub/LinkedIn icons + mobile compact drawer
│   │   └── Footer.tsx          # Dark moonlit ridge, "——— つながる ———", "Let's build something intelligent.", GitHub/LinkedIn/Email links
│   ├── hero/
│   │   ├── HeroSection.tsx     # Asymmetric grid: left editorial block + right layered portrait
│   │   ├── HeroBackdrop.tsx    # Layered parallax: mountains-far, mountains-mid, red-sun, pagoda, brush-wave, branch-top-left
│   │   └── CharacterPortrait.tsx # Independent halo-circle + character layers for differential parallax
│   ├── about/
│   │   └── AboutSection.tsx    # 3-column editorial layout: "About —" | Bio | Degree & Location with vertical hairline + left cherry twig
│   ├── projects/
│   │   ├── ProjectsSection.tsx # "プロジェクト —", "Selected Projects.", subtitle + alternating showcase stream
│   │   └── ProjectRow.tsx      # Reusable alternating left/right row: calligraphic numeral, "/", title., description, tech pills, ↗ link, layered scene artwork
│   └── animations/
│       ├── SmoothScroll.tsx    # Lenis + GSAP ticker bridge + reduced-motion guard
│       ├── ParallaxLayer.tsx   # Declarative GSAP ScrollTrigger scrub wrapper (transform-only)
│       ├── InkReveal.tsx       # Feathered CSS mask-image / clip-path reveal mimicking D.A.D. ink wipes
│       └── FallingPetals.tsx   # High-FPS HTML5 <canvas> sakura particle engine (GPU-friendly, zero DOM thrash)
├── data/
│   ├── profile.ts              # Identity, nav items, social links, About metadata
│   └── projects.ts             # Strictly typed array of 4 projects in fixed order (01–04)
└── lib/
    └── motion.ts               # Shared GSAP ease curves, responsive matchMedia breakpoints, reduced-motion helpers
```

### Key Architectural Decisions
1. **Canvas vs DOM for Falling Petals:** Use a single fixed `pointer-events-none` `<canvas>` (`devicePixelRatio` capped at `2`) rendering pre-decoded petal sprites from `public/assets/cherry-blossoms/petal-*.webp`. Unlike animating 25+ DOM `<img>` nodes, Canvas eliminates style recalculation and composite layer explosion while supporting subtle 3D-like rotation, varied scale/opacity, wind gusts during Hero entrance, and automatic throttling/pausing when off-tab (`visibilitychange`) or under `prefers-reduced-motion`.
2. **Ink-Wash Mask Reveals (`InkReveal`):** Replicate D.A.D.'s signature feathered text/image wipe using CSS `mask-image` with a multi-stop radial/linear soft-edge gradient or pre-authored ink-brush alpha mask animated via GSAP (`mask-position` / `WebkitMaskPosition` or SVG `<feTurbulence>` / `<mask>` where performant, with instant `opacity` fallback on low-power mobile).
3. **Typography Strategy:**
   - **Display Serif (`KUNAL.`, `About`, `Selected Projects.`, project titles, footer headline):** High-contrast editorial serif matching `approved-portfolio.png` — e.g., **Cormorant Garamond** or **Playfair Display** (weights 400, 500, 600, italic for subheadline/descriptions) loaded via `next/font/google`.
   - **UI / Pills / Nav:** Clean humanist sans (**Inter** or **Plus Jakarta Sans** only for micro-pills/UI metadata if needed; `approved-portfolio.png` uses serif even in nav/body and light sans for pills).
   - **Japanese Decorative Labels (`機械学習`, `プロジェクト`, `つながる`):** **Noto Serif JP** (`400`) subsetted for crisp kanji/kana rendering.

---

## 4. Asset Loading, Optimization & Responsive Strategy

### 4.1 Asset Pipeline (Phase 02 Prerequisites)
- Extract individual layers from `assests/image.png`, `assests/image copy.png`, and `assests/image copy 2.png` into `public/assets/` using automated/precision bounding-box slicing + edge matting (removing near-zero alpha noise and caption text).
- Convert production images to **WebP** (with crisp alpha channel) sized appropriately for `1x` and `2x` DPR; resolve low-resolution sprite scaling (`character`, `house_lake`, `torii`, `waterfall_cliff`, `mountain_fuji`) via clean upscaling or user-supplied HD originals before Phase 04.
- **Loading Strategy:**
  - `priority` / eager decode for Hero above-the-fold layers (`character`, `halo-circle`, `red-sun`, `mountains-far`, `branch-top-left`, `paper-texture`).
  - `loading="lazy"` + `decoding="async"` for below-the-fold project scenes (`waterfall-cliff`, `house-lake`, `torii`, `moon-scene`), paired with fixed aspect-ratio containers (`aspect-[W/H]`) to guarantee **CLS = 0**.

### 4.2 Responsive Breakpoints (`docs/responsive.md`)
All 6 target widths (`1440px`, `1280px`, `1024px`, `768px`, `390px`, `375px`) will be managed via Tailwind responsive classes + `gsap.matchMedia()`:
- **Desktop (`>= 1024px`):** Full asymmetrical layout matching `approved-portfolio.png`; full multi-layer parallax + Canvas petals + ink-wipe ScrollTriggers.
- **Tablet (`768px–1023px`):** Proportionally scaled `clamp()` typography (`KUNAL.` scales fluidly without colliding with portrait); reduced parallax displacement (`50%` amplitude) and fewer simultaneous animated layers.
- **Mobile (`< 768px`):**
  - Compact top bar (`KUNAL.` or minimal mark + hamburger toggle opening a clean warm-paper `#F8F1E8` drawer).
  - Hero stacks cleanly: `KUNAL.` + CTA above or cleanly framed beside/above prominent full-width uncropped `character` + `halo-circle`.
  - About switches from 3 columns to a spacious vertical editorial stack.
  - Projects stack vertically (scene illustration above or cleanly interleaved with `01 / Title.` block), preserving alternating left/right numeral rhythm where horizontal space permits, with `overflow-x: clip` preventing horizontal scrollbars.
  - Heavy parallax disabled; replaced with lightweight fade-up reveals and reduced petal count (e.g., 6 subtle petals).

---

## 5. Accessibility, Performance & SEO

- **Accessibility (`11-accessibility`, `50-motion-accessibility`):**
  - Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), single `<h1>` (`KUNAL.`), logical heading levels (`h2` for About/Selected Projects/Footer, `h3` for Projects `01`–`04`).
  - Decorative Japanese labels and purely ambient illustrations/Canvas marked `aria-hidden="true"`; meaningful `alt` text on character and primary scenes.
  - Contrast verification: `#2B2B2B` on `#F8F1E8` (`~12.4:1`), `#F8F1E8` on `#111010` (`~17.3:1`); note `#D56B6B` Sakura Red is used **only** for decorative periods, rules, and active underline—not small body text—ensuring WCAG AA compliance.
  - Full `prefers-reduced-motion: reduce` support: bypasses Lenis, skips Canvas petal loop, disables scroll scrubbing, renders all sections at full opacity immediately.
- **Performance (`17-frontend-performance`, `51-animation-performance`, `57-web-vitals`):**
  - Animate strictly GPU-composited properties (`transform`, `opacity`, `clip-path`/`mask-position`); zero `top`/`left`/`width`/`height` tweens.
  - Zero per-frame React state updates (`useRef` + GSAP direct DOM writes).
  - `gsap.context()` / `useGSAP()` cleanup guarantees zero leaked ScrollTriggers or ticker callbacks.
- **SEO & Metadata (`58-seo`):**
  - Next.js `metadata` export with OpenGraph, Twitter Card, canonical URL, descriptive `<title>` (`Kunal Suryavanshi — AI/ML Engineer & Developer`), JSON-LD `Person` schema.
- **Deployment Strategy:**
  - Static/SSG export or standard Next.js build deployed to **Vercel** (matches Kunal's GitHub profile stack badge) with automatic preview URLs per phase milestone.

---

## 6. Verified Antigravity Skills Audit

Actual skill directories in `/Users/kunalsuryanshi/.agents/skills/` were inspected directly and compared against `docs/skills.md`.

### 6.1 Status of Skills Cited in `docs/skills.md`

| Skill Name in `docs/skills.md` | Actual Status in Environment | Verified Path / Exact Name | Alternative Where Missing |
|---|---|---|---|
| `frontend-design` | **MISSING** | — | `01-frontend-architecture`, `08-ui-ux-design`, `65-design-to-code`, `68-ai-ui-generation`, `impeccable` |
| `design-taste-frontend` | **INSTALLED** | `.agents/skills/design-taste-frontend/SKILL.md` | *(Note: honor `approved-portfolio.png` brief over generic dial defaults)* |
| `ui-ux-pro-max` | **MISSING** | — | `08-ui-ux-design`, `impeccable` (`critique`, `audit`) |
| `web-design-guidelines` | **MISSING** | — | `05-html`, `06-css`, `11-accessibility`, `impeccable` |
| `composition-patterns` | **MISSING** | — | `10-component-engineering`, `02-react` |
| `brandkit` | **INSTALLED** | `.agents/skills/brandkit/SKILL.md` | *(Image-generation skill only; not for frontend code)* |
| `theme-factory` | **MISSING** | — | `09-design-systems` |
| `gsap-web` | **INSTALLED** | `.agents/skills/gsap-web/SKILL.md` | Includes `references/scrolltrigger-lenis.md` & `scrolltrigger-cookbook.md` |
| `lenis` | **INSTALLED (numbered)** | `.agents/skills/24-lenis/SKILL.md` | Combined with `gsap-web` Lenis guide |
| `scroll-storytelling` | **INSTALLED (numbered)** | `.agents/skills/27-scroll-storytelling/SKILL.md` | — |
| `parallax` | **INSTALLED (numbered)** | `.agents/skills/33-parallax/SKILL.md` | — |
| `pinned-scroll` | **INSTALLED (numbered)** | `.agents/skills/35-pinned-scroll/SKILL.md` | — |
| `scroll-progress` | **INSTALLED (numbered)** | `.agents/skills/36-scroll-progress/SKILL.md` | — |
| `page-transitions` | **INSTALLED (numbered)** | `.agents/skills/38-page-transitions/SKILL.md` | — |
| `motion-accessibility` | **INSTALLED (numbered)** | `.agents/skills/50-motion-accessibility/SKILL.md` | — |
| `animation-performance` | **INSTALLED (numbered)** | `.agents/skills/51-animation-performance/SKILL.md` | — |
| `visual-regression` | **INSTALLED (numbered)** | `.agents/skills/54-visual-regression/SKILL.md` | — |
| `image-optimization` | **INSTALLED (numbered)** | `.agents/skills/18-image-optimization/SKILL.md` | — |
| `webapp-testing` | **MISSING** | — | `55-frontend-testing`, `56-browser-debugging`, `browser` subagent |
| `verification-before-completion` | **MISSING** | — | `69-ai-frontend-workflow`, `54-visual-regression`, `impeccable` |

### 6.2 Additional Relevant Installed Skills & Conflict Guardrails
- **Highly Useful Installed Skills Found:** `03-nextjs`, `04-typescript`, `06-css`, `07-responsive-design`, `22-gsap`, `23-gsap-scrolltrigger`, `30-canvas-animation`, `32-text-animation`, `49-responsive-animation`, `52-mobile-animation`, `57-web-vitals`, `58-seo`, `66-screenshot-to-code`, `minimalist-ui`, `impeccable`.
- **Conflict Warning:** `high-end-visual-design` (installed) enforces "Double-Bezel" rounded cards (`rounded-[2rem]`), glassmorphism, and floating pill navbars—which directly **violate** `rules.md` §2 and `approved-portfolio.png`. Do **not** apply `high-end-visual-design` patterns; use `impeccable` (`Experience` mode, which explicitly mandates *"The brief wins"*) and `66-screenshot-to-code`.

### 6.3 Task-to-Verified-Skill Execution Map (Phases 02–08)

| Implementation Phase / Task | Recommended Verified Skills |
|---|---|
| **Phase 02 — Asset Preparation & Optimization** | `18-image-optimization` |
| **Phase 03 — Design System & Next.js Scaffold** | `01-frontend-architecture`, `03-nextjs`, `04-typescript`, `06-css`, `09-design-systems` |
| **Phase 04 — Static Mockup Recreation** | `66-screenshot-to-code`, `05-html`, `10-component-engineering`, `impeccable` (`Experience` mode), `minimalist-ui` |
| **Phase 05 — Lenis, Parallax, Ink Reveals & Petals** | `gsap-web`, `22-gsap`, `23-gsap-scrolltrigger`, `24-lenis`, `27-scroll-storytelling`, `30-canvas-animation`, `32-text-animation`, `33-parallax`, `51-animation-performance` |
| **Phase 06 — Project Content Integration** | `58-seo`, `11-accessibility` |
| **Phase 07 — Responsive & Mobile Adaptation** | `07-responsive-design`, `49-responsive-animation`, `52-mobile-animation`, `50-motion-accessibility` |
| **Phase 08 — Visual QA, Testing & Verification** | `54-visual-regression`, `55-frontend-testing`, `56-browser-debugging`, `57-web-vitals`, `impeccable` (`critique`/`audit`/`polish`) + `browser` subagent |
