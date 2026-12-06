# Research Summary — Executive Findings & Phase 02 Readiness

> **Phase 01 Executive Summary** | Strictly Research & Documentation (Zero implementation code or file mutations performed)

---

## 1. Major Findings

1. **Authoritative Visual Spec Is Clear & Cohesive (`refrences/approved-portfolio.png`):**
   - A 1024 × 1536 Japanese sumi-e editorial portfolio on warm washi paper (`#F8F1E8`) with charcoal typography (`#2B2B2B`), deep ink dark zones (`#111010`), and sakura red accents (`#D56B6B`).
   - Features 4 alternating left/right project entries (`01`–`04`) anchored by borderless Japanese landscape scenes—**zero cards, zero grids, generous whitespace**.
2. **Motion Reference Is Rich & Technically Achievable (`refrences/DAD-refrence.mov`):**
   - Studied across 63 frames (31.66s @ 60fps). Key motion signatures: diagonal sakura petal burst on hero load, feathered ink-wash mask reveals on text and media, two-stage rule/content entrances, ink-sweep button hover fills, smooth momentum scroll, and seamless light-paper → nocturnal-lake footer transition.
   - Layout remains strictly Kunal's `approved-portfolio.png` (vertical alternating layout), while adopting D.A.D.'s motion language.
3. **Existing `assests/` Files Are Collage Sprite Sheets, Not Ready Assets:**
   - All 4 files in `assests/` are 1536 × 1024 multi-item collage sheets with text captions underneath each sprite.
   - `image copy 2.png` and `image copy 3.png` are **byte-for-byte identical duplicates**.
   - Extracting sprites from these sheets yields sub-assets around ~`300–550 px` wide, meaning hero/landscape elements need HD exports or clean upscaling in Phase 02.
4. **GitHub Project Audit Reveals Real Implementation Depth & One Empty Stub:**
   - **01 Axiom Intelligence** (`Kunal-net/Axiom`): Full-stack FastAPI + React 19 + TypeScript + PostgreSQL + Multi-LLM (`ai/`) platform (3-member team project).
   - **02 House Price Prediction** (`Kunal-net/House-price-prediction-project`): Complete 61-cell Jupyter notebook on 4,600 Seattle-area properties (`LinearRegression`, Chi-square city selection, `R² = 0.632`).
   - **03 Placement Status Predictor** (`Kunal-net/Placement-status-predictor`): Complete 36-cell Jupyter notebook benchmarking 5 classifiers on 10,000 student records (`DecisionTreeClassifier` 1.0000, `LogisticRegression` 0.9970 acc / 0.9911 F1, `SVC` 0.9918 acc, `KNN` 0.9703 acc, `GaussianNB` 0.9670 acc).
   - **04 Movie Recommendation System** (`Kunal-net/Movie-recommendation`): **Currently contains ONLY `README.md` and `LICENSE`** — zero source code, notebooks, or datasets exist in the repo.
5. **Skills Audit Verified 70+ Installed Skills (with Naming Differences from `docs/skills.md`):**
   - Core motion & optimization skills (`gsap-web`, `22-gsap`, `23-gsap-scrolltrigger`, `24-lenis`, `27-scroll-storytelling`, `33-parallax`, `50-motion-accessibility`, `51-animation-performance`, `54-visual-regression`, `18-image-optimization`, `impeccable`) are installed and verified. Seven skill names in `docs/skills.md` do not exist verbatim (`frontend-design`, `ui-ux-pro-max`, `web-design-guidelines`, `composition-patterns`, `theme-factory`, `webapp-testing`, `verification-before-completion`) and have documented installed replacements.

---

## 2. Non-Negotiable Design Requirements

- **Exact Palette:** `#F8F1E8` (Warm Paper), `#E6D8CC` (Parchment), `#2B2B2B` (Charcoal), `#111010` (Ink Black), `#D56B6B` (Sakura Red), `#77716B` (Muted Grey).
- **Typography:** High-contrast editorial serif display + italic serif subheadings/descriptions + Japanese section labels (`機械学習`, `プロジェクト`, `つながる`) + subtle compact pill tags.
- **Composition:** Top-right minimal nav (`Home`, `Projects`, `About`, `Contact`, GitHub, LinkedIn); Hero (`KUNAL.`, portrait in ink halo, red sun, pagoda, top-left sakura branch); 3-column About band; alternating `01 /`–`04 /` projects; dark moonlit Footer (`Let's build something intelligent.`).
- **Strict Bans:** No card grids, no SaaS containers, no invented projects/metrics, no generic gradients, no moving/renaming `assests/`.

---

## 3. Technical Recommendations

- **Stack:** Next.js (App Router) + React + TypeScript + Tailwind CSS v4 + GSAP 3 + ScrollTrigger (`@gsap/react`) + Lenis + Lucide React.
- **Single-Loop Motion Sync:** Drive `lenis.raf(time * 1000)` inside `gsap.ticker` with `gsap.ticker.lagSmoothing(0)` and `lenis.on('scroll', ScrollTrigger.update)` to eliminate pin jitter and trigger drift.
- **Particles:** Use a single `<canvas>` layer (`FallingPetals`) capped at DPR 2 rather than dozens of animated DOM nodes.
- **Accessibility & Mobile:** Full `prefers-reduced-motion` bypass, `gsap.matchMedia()` responsive adaptation across `1440px` down to `375px`, semantic HTML landmarks, and `CLS = 0` via fixed aspect ratios.

---

## 4. Missing Assets & Gaps

1. **Isolated Transparent Sprite Files:** All individual sprites (`character`, `halo_circle`, `red_sun`, `pagoda`, `mountains_layer_1/2`, `waterfall_cliff`, `house_lake`, `mountain_fuji`, `torii`, `moon_scene`, `moon`, `grass`, `branch_top_left`, `branch_about`, `brush_wave`, `ink_stroke`, `ground_mist`, individual `petal-*`) must be cleanly sliced from the 3 distinct collage sheets in `assests/` into `public/assets/`.
2. **High-Resolution Paper Texture (`paper-texture.webp`):** Current swatch in collage is ~`280 × 140 px`; needs seamless high-res washi grain texture.
3. **Full-Width Dark Footer Ridge:** Needs a wide dark sumi-e foreground hill composition spanning 100% width below Project 04 and behind the Footer links.
4. **HD Resolution for Hero Character & Landscapes:** Slicing from `1536 × 1024` sheets yields ~`300–550 px` wide sprites; needs either HD source files from the user or clean upscaling in Phase 02.
5. **Project Screenshots (`docs/assets.md` §7):** None exist in workspace (relevant only if optional project detail pages/modals are built; main homepage uses Japanese landscapes per `approved-portfolio.png`).

---

## 5. Unresolved Questions & Documentation Conflicts

| # | Conflict / Gap | Source A | Source B |
|---|---|---|---|
| **Q1** | **About Bio & College Metadata** | `approved-portfolio.png`: *"I'm Kunal, an undergraduate at Newton School of Technology, Bengaluru..."* + `B.Tech in CS & AI` / `Bengaluru, India` | `docs/content.md` §4: Different 2-sentence bio without Newton School of Technology or location column |
| **Q2** | **Project 04 Display Title** | `approved-portfolio.png`, `rules.md`, `docs/design.md`: `Movie Recommendation` | `README.md`, `docs/content.md` Name field: `Movie Recommendation System` |
| **Q3** | **LinkedIn & Email Links** | `docs/content.md`: `"To be provided."` | `Kunal-net/README.md` (public GitHub profile) lists `linkedin.com/in/kunal-suryavanshi-7256533ba` and `bhawikakunal@gmail.com` |
| **Q4** | **Movie Recommendation Empty Repo** | `docs/content.md`: TF-IDF / Cosine Similarity project | `github.com/Kunal-net/Movie-recommendation`: Contains only `README.md` & `LICENSE` (no code) |
| **Q5** | **Project Links Destination (`↗`)** | `approved-portfolio.png` shows `↗` next to each project | `docs/content.md` §6 mentions "Detailed project pages may additionally include..." vs direct GitHub external links |
| **Q6** | **Axiom Authorship Framing** | Portfolio showcases Kunal's work | `Axiom` repo documents a 3-member team (`Frontend M1`, `Backend M2`, `AI M3`) |

---

## 6. Implementation Risks

1. **Sprite Resolution & Haloing Risk:** Cropping sprites from `1536 × 1024` sheets with near-transparent (`alpha=1..2`) backgrounds risks blurry scaling on Retina displays and faint rectangular edge artifacts if not properly matted and upscaled in Phase 02.
2. **Ink-Mask Performance on Safari/Mobile:** Complex CSS `mask-image` animations or SVG turbulence filters can cause frame drops on mobile Safari if applied to large scroll containers. *Mitigation:* Use GPU-friendly `clip-path`/radial-gradient masks on desktop and clean opacity+transform reveals on mobile (`< 768px`).
3. **Hero Typography vs Portrait Overlap Across Viewports:** At `1024px–1280px`, oversized `KUNAL.` text could collide with the right-side portrait unless both use coordinated `clamp()` sizing and responsive grid columns.
4. **Portfolio Credibility Risk on Project 04:** Linking directly to `Kunal-net/Movie-recommendation` while it has zero code may surprise technical recruiters unless Kunal uploads the notebook/code or scopes expectations clearly.

---

## 7. Recommended Development Sequence (Per `docs/development.md`)

1. **Phase 02 — Asset Preparation:** Slice, alpha-clean, upscale/source HD sprites from `assests/` into `public/assets/`, synthesize seamless paper texture & wide footer hill, and verify transparency/dimensions.
2. **Phase 03 — Design System & Scaffold:** Initialize Next.js + TypeScript + Tailwind v4, configure Google Fonts, CSS tokens, and verify typography/color accuracy.
3. **Phase 04 — Static Structure:** Build Navbar, Hero, About, Projects `01`–`04`, and Footer to match `approved-portfolio.png` pixel-for-pixel before adding motion.
4. **Phase 05 — Animation Choreography:** Integrate Lenis + GSAP ticker sync, hero entrance sequence, multi-layer parallax, ink-mask reveals, ink-sweep hovers, and Canvas falling petals.
5. **Phase 06 — Project & Link Integration:** Wire verified `src/data/projects.ts` and approved personal links/metadata.
6. **Phase 07 — Responsive Optimization:** Tune `1440px`, `1280px`, `1024px`, `768px`, `390px`, `375px` layouts and `gsap.matchMedia()` motion scaling.
7. **Phase 08 — Visual Regression & Final QA:** Run browser screenshots/scroll recordings against `approved-portfolio.png` & `DAD-refrence.mov`, verify `prefers-reduced-motion`, Lighthouse/Web Vitals, and all links.

---

## 8. Decisions Requiring User Approval Before Phase 02

1. **Confirm About Section Copy & Metadata:** Keep the `approved-portfolio.png` copy (*"undergraduate at Newton School of Technology, Bengaluru..."* + `B.Tech in CS & AI` / `Bengaluru, India`) or use `docs/content.md` §4 wording?
2. **Confirm Contact Links:** Approve using `www.linkedin.com/in/kunal-suryavanshi-7256533ba` and `bhawikakunal@gmail.com` (found on `github.com/Kunal-net`), or provide preferred links?
3. **Confirm Project 04 Title & Repo Status:** Display `Movie Recommendation.` (matching mockup & `rules.md`) or `Movie Recommendation System.`? Will code be pushed to `Kunal-net/Movie-recommendation` before launch?
4. **Confirm Project `↗` Click Behavior:** Should clicking a project link open the GitHub repository directly (`target="_blank"`), or navigate to a dedicated in-app `/projects/[slug]` case-study page (which links to GitHub)?
5. **Confirm Asset Resolution Strategy for Phase 02:** Do you have higher-resolution standalone illustration exports available, or should Phase 02 slice the collage sheets in `assests/` and apply clean 2x–4x AI/detail-preserving upscaling?
6. **Confirm Axiom Role Description:** Specify Kunal's primary role/contributions in the 3-member `Axiom` project if detailed project pages are enabled.
7. **Phase 02 Authorization:** Approve proceeding from Phase 01 (Research) to **Phase 02 (Asset Preparation)**.
