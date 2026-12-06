# Final Visual, Animation, Performance & Accessibility QA Report

> Verified against `refrences/approved-portfolio.png` and `refrences/DAD-refrence.mov` using production build (`npm run start`) in Brave Headless + Chrome DevTools Protocol (CDP).

---

## 1. Visual Regression vs. `refrences/approved-portfolio.png`

- **Matched Faithfully:**
  - Warm `#F8F1E8` seamlessly tiled washi paper canvas (`512×512`) and exact editorial typography scale (`Playfair Display`, `Newsreader`, `Inter`, `Noto Serif JP`).
  - Hero composition: Top-left overhanging cherry blossom branch, `機械学習 —` sakura rule eyebrow, `KUNAL.` with sakura-red accent dot, italic subheadline, ink-sweep `Explore Projects ↗` CTA, `About Me ↓` link, circular sumi-e enso halo portrait with glasses & katana, rising crimson sun, pagoda hill, layered mountains, and brush ridge.
  - About section: Three-column editorial structure with vertical hairline separator, `B.Tech in CS & AI` / `Newton School of Technology` / `Bengaluru, India`, and subtle bottom misty ridge bridge.
  - Selected Projects: Alternating composition with italicized numerals (`01`, `02`, `03`) + diagonal slashes + outline `TechPill` buttons (`01` right cliff pagoda/waterfall, `02` left lake house + Mt. Fuji mist, `03` right Torii gate + traveler under sakura).
  - Footer transition: Gradual warm-paper tonal wash into nocturnal `#111010` charcoal ridge with seated figure + full moon (`moon-scene.webp`) on the left crest, distant lower-right pagoda silhouette, pale drifting nocturnal mist, `つながる` eyebrow, `Let's build something intelligent.`, and `GitHub`, `LinkedIn`, `Email` links.
- **Intentional Approved Divergences from Static Mockup:**
  - Replaced `House Price Prediction` and `Placement Status Predictor` with verified Kaggle projects `Credit Card Fraud Detection` and `Spaceship Titanic`, and omitted `04 Movie Recommendation` as specified.
  - Replaced heavy static fog with light, spaced, document-coordinate drifting clouds + full-document falling sakura petals matching the living atmospheric feel of `refrences/DAD-refrence.mov`.

---

## 2. Animation Quality Assurance (8 Critical Tests)

| Test | Verification Method | Measured Result | Status |
|---|---|---|---|
| **1. Initial Page Load** | Load `http://localhost:3000/` (`1440×900`) | Hero staggered reveal completes cleanly (`brokenImgsCount: 0`, `consoleErrorCount: 0`) | **PASS** |
| **2. 15s Idle Viewing (Hero)** | Capture `t=0s`, `t=5s`, `t=15s` at `scrollY=0` | `119,134` changed pixels (`0→5s`), `114,609` changed pixels (`5→15s`); continuous cloud & petal motion | **PASS** |
| **3. Normal Scrolling** | 13 incremental scroll captures Hero → Footer | Document clouds & petals travel smoothly in document space (`cloudsPosition: absolute`, `petalsPosition: absolute`) | **PASS** |
| **4. Fast Scrolling** | Instant jump `0 -> 2392px` | Zero layout jumps, zero broken parallax transforms, `[data-footer-wash]` & reveals engage cleanly | **PASS** |
| **5. Reverse Scrolling** | 7 reverse steps Footer → Hero (`2392 -> 0`) | Upper document clouds and petals return into view seamlessly | **PASS** |
| **6. All Sections Visited** | Settled captures at Hero, About, Proj 01, 02, 03, Footer | `stuckHiddenCountAfterFullScroll: 0`; all titles, copy, pills, and footer links at `opacity: 1` | **PASS** |
| **7. 10s Idle After Scroll** | Hold at Project 02 (`t=0s` vs `t=10s`, zero scroll) | `94,574` changed pixels; clouds & petals keep moving continuously | **PASS** |
| **8. Return to Top** | `scrollTo(0, 0)` after full scroll | Hero parallax anchored cleanly at `0%` offset; `0` hidden or displaced elements | **PASS** |

- **Captured Visual Proof Directory (`scratch/phase05_qa/`):**
  - `final_hero.png`, `final_about.png`, `final_proj1.png`, `final_proj2.png`, `final_proj3.png`, `final_footer.png`
  - Animated continuous scroll recording: `scroll_recording.gif`
  - 6-viewport matrix: `qa_responsive_matrix.png`

---

## 3. Responsive Matrix Results (All 6 Target Viewports)

| Viewport | Device Class | `scrollWidth / clientWidth` | `scrollHeight` | Overflow | Interactive / Visual Notes | Status |
|---|---|---|---|---|---|---|
| `1440 × 900` | Desktop | `1440 / 1440` | `3292px` | None | Matches approved composition proportions (`vp_1440x900.png`) | **PASS** |
| `1280 × 800` | Laptop | `1280 / 1280` | `3307px` | None | Clean above-the-fold Hero & portrait framing (`vp_1280x800.png`) | **PASS** |
| `1024 × 768` | Small Desktop | `1024 / 1024` | `3271px` | None | Nav, Hero display, and CTAs clear without wrap issues (`vp_1024x768.png`) | **PASS** |
| `768 × 1024` | Tablet | `768 / 768` | `3975px` | None | `50%` scaled parallax; `cherry-branch-about` clears heading cleanly (`vp_768x1024.png`) | **PASS** |
| `390 × 844` | Mobile | `390 / 390` | `3596px` | None | Mobile drawer opens on click (`opened: true`) & closes on `Escape` (`closedOnEscape: true`) (`vp_390x844.png`) | **PASS** |
| `375 × 812` | Small Mobile | `375 / 375` | `3664px` | None | Washi halo preserves `KUNAL.` nav legibility; proportional petal density (`vp_375x812.png`) | **PASS** |

---

## 4. Performance & Asset Audit

- **Total Image Assets:** `2.9M` across `31` compressed WebP images in `public/assets/` (`cloud-*`: `15–23KB` each; `petal-1..6`: `1.4–9.8KB`; `cherry-branch-hero.webp`: `320KB`).
- **Animation Architecture:**
  - Single shared `requestAnimationFrame` ticker coupling GSAP + Lenis (`gsap.ticker.lagSmoothing(0)`).
  - Document-coordinate `FallingPetals` updates `transform`/`opacity` strictly for particles near `[scrollY - 180, scrollY + innerHeight + 180]` (zero React state updates per frame).
  - Hero above-the-fold illustrations (`character`, `halo-circle`, `cherry-branch-hero`, `mountains-*`, `red-sun`, `pagoda`, `brush-hill`) preloaded with `priority` and explicit `aspect-ratio` dimensions to prevent layout shifts.

---

## 5. Accessibility & Reduced Motion Audit

- **Landmarks & Heading Hierarchy:** `<header>`, `<main id="main-content">`, `<footer>`, `<nav>` landmarks (`Primary navigation`, `Mobile navigation`, `Contact links`), strictly ordered `H1 (KUNAL.) -> H2 (About / Selected Projects / Let's build something intelligent.) -> H3 (01 / 02 / 03)`.
- **Keyboard & Focus:** Skip-to-main link (`.skip-link`) and `:focus-visible` outline (`2px solid #D56B6B`) verified across links and buttons; mobile drawer restores focus to toggle button on `Escape`.
- **Measured WCAG Contrast Ratios:**
  - Primary body/headings (`#2B2B2B` on `#F8F1E8`): **`12.63:1`** (WCAG AAA)
  - Footer headline (`#F8F1E8` on `#111010`): **`16.95:1`** (WCAG AAA)
  - Footer links (`#E6D8CC` on `#111010`): **`13.62:1`** (WCAG AAA)
  - Primary CTA text (`#F8F1E8` on `#111010`): **`16.95:1`** (WCAG AAA)
  - Secondary muted caption token (`#77716B` on `#F8F1E8`): **`4.30:1`** (borderline below 4.5:1 AA normal text — intentionally kept exact to approved palette `#77716B` per visual lock).
- **`prefers-reduced-motion` Emulation Check:** Confirmed `hasPending: false`, `heroTextOpacity: 1`, `petalImgCount: 0`, and CSS drift/float animations disabled cleanly.

---

## 6. Known Limitations

1. **Automated Screen Recording Format:** Google Chrome (`Google Chrome.app`) is not installed in `/Applications/`, so the `chrome_devtools` MCP agent could not attach to a Chrome profile; full CDP browser automation, screenshots, 6-viewport matrix, and continuous scroll capture (`scroll_recording.gif`) were executed via locally installed Brave Browser (`Brave Browser.app` Chromium engine).
2. **External LinkedIn HEAD Check:** Automated server-side HTTP checks against LinkedIn return `HTTP 999` due to LinkedIn anti-bot filtering; browser navigation to `https://www.linkedin.com/in/kunal-suryavanshi-7256533ba` works normally for users.
3. **Production Canonical Domain:** Left unset (`NEXT_PUBLIC_SITE_URL` optional in `.env.example`) until the final Vercel / custom domain is confirmed by Kunal.
