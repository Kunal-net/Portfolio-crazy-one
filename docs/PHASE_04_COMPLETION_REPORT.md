# Phase 04 — Animations & Interactions Completion Report

> **Phase 04 Deliverable** | Motion Benchmark: `refrences/DAD-refrence.mov` | Visual Benchmark: `refrences/approved-portfolio.png`

---

## 1. Summary of Implemented Animation Systems

1. **Single-Loop Lenis + GSAP ScrollTrigger Synchronization (`src/components/animations/SmoothScrollProvider.tsx`, `src/lib/gsap.ts`):**
   - Installed `gsap`, `@gsap/react`, and `lenis` (zero overlapping motion libraries such as Framer Motion or Three.js).
   - Synchronized Lenis (`duration: 1.15`, `smoothWheel: true`) with GSAP via **one unified loop**: `lenis.on("scroll", ScrollTrigger.update)`, `gsap.ticker.add((t) => lenis.raf(t * 1000))`, and `gsap.ticker.lagSmoothing(0)`.
   - Routed `#projects`, `#about`, `#contact`, and `#home` anchor clicks through `lenis.scrollTo(..., { offset: -24 })`.
   - Automatically triggers `ScrollTrigger.refresh()` after `document.fonts.ready` and `window` `load`, and destroys Lenis + detaches ticker/listeners cleanly on unmount or when `prefers-reduced-motion: reduce` is active.

2. **Document-Coordinate Falling Cherry Blossom Petals (`src/components/animations/AtmosphericBackdrop.tsx`, `src/components/animations/FallingPetals.tsx`, `src/app/page.tsx`):**
   - Mounted as `position: absolute; inset: 0; overflow: hidden; zIndex: 38; pointer-events: none` inside the full-document container in `src/app/page.tsx` (**zero `position: fixed`**).
   - Petals exist across the full document height (`docY ∈ [0, docHeight]`, `ResizeObserver`-synchronized), physically fall (`docY += vy * dt`), sway, rotate, flutter in 3D, wrap seamlessly across document top/bottom and left/right bounds, and **scroll naturally out of view with the document** as the user scrolls past while continuing to fall autonomously when idle.
   - Pool scales to full document height (`~22` desktop / `14` tablet / `8` mobile per viewport height, `80` active document petals on `3292px` desktop), skipping style updates for offscreen particles outside `[scrollY - 180, scrollY + innerHeight + 180]`, and bypassing under `prefers-reduced-motion`.
   - **Section Stacking Fixes (`HeroSection.tsx`, `ProjectsSection.tsx`, `FooterSection.tsx`):** Removed unnecessary container-wide `z-[var(--z-content)]` / `z-[35]` stacking traps so `zIndex: 38` petals render crisply above backgrounds, clouds, and dark footer artwork while remaining behind `z-[40]` headings, descriptions, tech pills, CTAs, and `z-[50]` navigation links.

3. **Choreographed Hero Entrance (`src/components/animations/PortfolioMotionController.tsx`, `src/components/hero/HeroSection.tsx`):**
   - Sequenced GSAP timeline (`power3.out`):
     1. Distant mountains, mid-ground mountains, `red-sun`, `pagoda`, and `brush-hill` (`0.00s`)
     2. `halo-circle` scale & subtle rotation (`0.14s`)
     3. `cherry-branch-hero` top-left slide + perpetual gentle breeze sway (`0.22s`)
     4. `character` entrance (`0.24s`)
     5. `機械学習 —`, `KUNAL.`, subtitle, and CTAs via feathered ink-wash mask wipe (`0.35s`)

4. **Organic Ink-Wash Mask Reveals & Calligraphic Micro-Motion (`src/app/globals.css`, `PortfolioMotionController.tsx`):**
   - Added `.ink-reveal-mask` (diagonal feathered gradient mask at `270%` width animated cleanly from `100% 0%` to `0% 0%` with `clearProps` on completion) on section headings, descriptions, and landscape scenes (`[data-ink-reveal]`).
   - Added diagonal hairline slash draws (`[data-slash-draw]` `scaleY: 0 -> 1`) and staggered `TechPill` entrances (`[data-pill-group]`) on Projects `01`–`03`.

5. **Multi-Layer Responsive Parallax (`gsap.matchMedia()`):**
   - **Desktop (`>=1024px`):** Full scrub parallax across Hero (`mountains-far` +14%, `red-sun` +20%, `pagoda` +11%, `mountains-mid` +9%, `halo-circle` +12%, `character` +5%, `brush-hill` -5%, `cherry-branch-hero` -8%), About (`cherry-branch-about` -10%, `mountains-ridge` -6%, `mountains-far` +10%), Projects (`waterfall-cliff` -8%, `mountain-fuji` +14% vs `house-lake` -7%, `torii` -8%), and Footer (`moon-scene` +9%, `mountains-far` +14%, `footer-ridge` -4%, `pagoda` +6%).
   - **Tablet (`768px–1023px`):** 50% reduced parallax amplitude.
   - **Mobile (`<768px`) & `prefers-reduced-motion`:** Parallax disabled; lightweight reveals and minimal/disabled petals preserved.

6. **Ink-Sweep Hover Interactions & Nocturnal Footer Transition:**
   - `.ink-sweep-cta` on `Explore Projects ↗` executes a diagonal `#D56B6B` sakura-ink sweep on hover/focus (`cubic-bezier(0.22, 1, 0.36, 1)`), paired with `.ink-link-sweep` directional underline reveals on editorial links and `↗` arrow glide.
   - `[data-footer-wash]` scrubs opacity `0 -> 1` across `#contact` (`top 92%` to `top 30%`) to deepen the warm washi surface gradually into the nocturnal `footer-ridge` & `#111010` moonlit scene.

7. **Persistent Layout-Level & Depth-Layered Sumi-e Cloud System (`src/components/animations/AtmosphericBackdrop.tsx`, `src/components/animations/CloudLayer.tsx`):**
   - Regenerated four horizontally seamless `1600px` sculpted sumi-e cloud/mist ribbon textures (`cloud-far.webp`, `cloud-mid.webp`, `cloud-fore.webp`, `cloud-night.webp`) with visible contrast against `#F8F1E8` washi paper and dark nocturnal `#111010`.
   - **Document-Space Atmospheric Clouds (`AtmosphericBackdrop` in `src/app/page.tsx`):** `position: absolute; inset: 0; overflow: hidden; zIndex: 6; pointer-events: none` spanning full document height (`~3292px`) with `6` widely spaced cloud bands (`top: 3%`, `20%`, `37%`, `54%`, `69%`, `82%`) drifting in alternating `left`/`right` directions (`28s–46s`), subtle vertical float (`12s–18s`), and breathing opacity (`15s–20s`). Because clouds belong to document coordinates (**zero `position: fixed`**), upper Hero clouds leave the viewport when scrolling down and lower Projects/Footer clouds enter naturally while idle drift never pauses.
   - **Section Depth Clouds (`CloudLayer.tsx`):** Layered `7` restrained landscape accent `CloudLayer` instances (`1` Hero, `1` About ridge bridge, `1` behind each of Projects `01`–`03`, and `2` Footer including pale `cloud-night` over the dark ridge at `z-[36]`) with GSAP scroll parallax isolated cleanly on outer wrappers.

---

## 2. Files Created & Modified

### Created
- `src/lib/gsap.ts`
- `src/components/animations/SmoothScrollProvider.tsx`
- `src/components/animations/FallingPetals.tsx`
- `src/components/animations/PortfolioMotionController.tsx`
- `src/components/animations/AtmosphericBackdrop.tsx`
- `src/components/animations/CloudLayer.tsx`
- `src/app/icon.svg`
- `public/assets/decorative/cloud-far.webp`, `cloud-mid.webp`, `cloud-fore.webp`, `cloud-night.webp`
- `docs/PHASE_04_COMPLETION_REPORT.md`

### Modified
- `package.json`, `package-lock.json` (added `gsap`, `@gsap/react`, `lenis`)
- `src/data/assets.ts` (registered `cloud-far`, `cloud-mid`, `cloud-fore`, `cloud-night`)
- `src/app/layout.tsx` (added synchronous pre-paint `anim-pending` script)
- `src/app/globals.css` (added `anim-pending`, `.ink-sweep-cta`, `.ink-link-sweep`, `.cloud-drift-left`, `.cloud-drift-right`, `.cloud-float-y`, `.cloud-breathe-layer`, and reduced-motion overrides)
- `src/app/page.tsx` (wrapped page with `SmoothScrollProvider`, `PortfolioMotionController`, and full-document `AtmosphericBackdrop`)
- `src/components/foundation/TechPill.tsx` (`data-pill-item`)
- `src/components/layout/Navbar.tsx` (`.ink-link-sweep` on nav links)
- `src/components/hero/HeroSection.tsx` (hero entrance, breeze sway, parallax attributes, `.ink-sweep-cta`, removed static hero petals)
- `src/components/about/AboutSection.tsx` (breeze sway, ink reveals, mountain parallax, removed static petal)
- `src/components/projects/ProjectRow.tsx` & `ProjectsSection.tsx` (ink reveals, slash draws, dual-layer parallax, pill stagger, removed static petals)
- `src/components/layout/FooterSection.tsx` (`data-footer-wash`, nocturnal parallax, ink reveals, link sweeps)

---

## 3. Verification Results

| Check | Command / Tool | Result |
|---|---|---|
| TypeScript Check | `npm run typecheck` (`tsc --noEmit`) | **PASS** (0 errors) |
| ESLint Check | `npm run lint` (`eslint`) | **PASS** (0 errors, 0 warnings) |
| Production Build | `npm run build` (`next build`) | **PASS** (clean Turbopack build) |
| GSAP Layer Isolation Audit | Python regex check across `src/components/**/*.tsx` | **PASS** (`0` elements share `data-parallax` with `data-hero-*`, `data-ink-reveal`, `data-breeze-sway`, `data-slash-draw`, `data-pill-item`, `cloud-drift-track`, or `cloud-breathe-layer`) |
| Live Server & DOM / Asset Check | `npm run start` (`http://localhost:3000`) + HTTP check | **PASS** (`200 OK` on `/`, all 6 `petal-1..6.webp` sprites, and all 4 sculpted `cloud-*.webp` layers; `cloudsPosition: absolute`, `petalsPosition: absolute` spanning full document height `3292px`) |
| Live Browser Verification (Brave Headless + CDP) | Hero -> About -> Projects 01–03 -> Footer -> Back to top + idle checks + mobile `390x844` | **PASS** (`6` document cloud bands + `80` document petals, `consoleErrorCount: 0`, `brokenImages: []`, desktop overflow `1440/1440`, mobile overflow `390/390`, Hero `2.5s` idle diff `87,488` px, Project 02 `2.5s` idle diff `55,182` px; confirmed `firstCloudViewportTop` moved `99 -> -2293 -> 99` and `visiblePetalCountInViewport` stayed `19–24` across all sections) |

---

## 4. Root-Cause Animation Stability Fixes Applied

Following Kunal's review of the initial Phase 04 behavior (twitching, flickering, jumping, and brief post-load disappearance), seven specific root causes were diagnosed and fixed:

1. **Eliminated Conflicting GSAP Tweens on the Same Element:** Previously, `[data-parallax]` shared the exact same DOM node with `[data-hero-*]`, `[data-ink-reveal]`, and `[data-breeze-sway]`, and `clearProps: "transform"` wiped out active parallax/breeze transforms upon entrance completion. All animations now live on strictly separated wrapper layers.
2. **Eliminated Post-Hydration Hero Disappearance (FOUC Blink):** Added a synchronous pre-paint `anim-pending` script in `src/app/layout.tsx` (bypassed under `prefers-reduced-motion`). GSAP sets exact initial states in `useLayoutEffect` before removing `anim-pending`, removing the visible-to-hidden-to-visible flash.
3. **Anchored Hero Parallax at `start: "top top"`:** `#home` layers previously used `start: "top bottom"`, causing them to initialize at ~48% scrub displacement on load (`scrollY = 0`). Hero parallax now starts at `"top top"` so rest displacement at `scrollY = 0` is strictly `0%`.
4. **Delayed Breeze Sway Until Entrance Completes:** `data-breeze-sway` now starts inside `heroTl`'s `onComplete` callback on its own inner wrapper, preventing mid-entrance rotation/translation fighting.
5. **Removed Mask-Rasterization Flickering & Reserved Image Aspect Ratios:** Replaced heavy `270%` CSS `mask-position` scrubbing on large landscape WebPs with GPU-composited `autoAlpha` + `y` + `scale` (`once: true`) and added explicit `aspect-ratio` locks to every image.
6. **Stabilized Canvas `FallingPetals` Timing & Wrapping:** Petal spawning starts immediately on mount (drawing `#D56B6B` vector sakura petals until all 6 `/assets/botanical/petal-*.webp` sprites decode), spawns continuously from above the top viewport edge with bidirectional breeze, fades smoothly, and wraps horizontally across viewport edges without abrupt resets.
7. **Debounced Settled `ScrollTrigger.refresh()`:** Replaced duplicate font/load refreshes with a single debounced `lenis.resize()` + `ScrollTrigger.refresh()`.

---

## 5. Next Step

- **Visual Artifacts Captured:** Verified section screenshots (`section_hero.png`, `section_about.png`, `section_proj1.png`, `section_proj2.png`, `section_proj3.png`, `section_footer.png`, `section_mobile_hero.png`) and the continuous scroll filmstrip (`scroll_filmstrip.png`) are saved in the conversation verification directory, and the production server is running live at `http://localhost:3000`.
- **Stop Gate:** Phase 04 remains paused awaiting Kunal's visual approval before proceeding.
