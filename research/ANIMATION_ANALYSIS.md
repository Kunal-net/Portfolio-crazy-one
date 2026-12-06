# Animation & Interaction Analysis — D.A.D. Reference & Portfolio Mapping

> **Phase 01 Deliverable** | Video Reference: `refrences/DAD-refrence.mov` (31.66s, 3420 × 2224 @ 60fps, 63 sampled frames @ 2fps) | Live URL: `https://d-a-d.gr/en/`

---

## 1. Epistemic Classification Standard

To avoid inventing interaction details, every finding below is explicitly classified into one of three categories:

1. **[OBSERVED]** — Directly visible across the frames of `refrences/DAD-refrence.mov`.
2. **[INFERRED]** — Strongly supported by visual cues (e.g., scroll thumb motion, feathered alpha edges, pixel displacements across consecutive frames), though underlying code/curves are not directly visible in the video.
3. **[UNVERIFIED]** — Behavior outside the recorded clip (e.g., multi-page route transitions, mobile touch/scroll behavior, exact CSS/GSAP easing parameters) that could not be verified from the recording alone.

---

## 2. Frame-by-Frame Chronology of `DAD-refrence.mov`

| Timestamp / Frames | Section | Behavior & Visual Evidence | Classification |
|---|---|---|---|
| `0.0s–1.5s` (Frames 001–003) | Hero (Initial state) | Static hero view (`D.A.D`, ink mountains, pine tree left, maple branch right, hanging wooden tags bottom-right, tiny bird perched on top of letter `D`, floating `-` pill at bottom center). Mouse moves toward browser Reload button. | **[OBSERVED]** |
| `2.0s–3.0s` (Frames 004–006) | Page Reload / Preload | Page reloads to clean warm-stone canvas (`#EAE9E3`-like). Floating bottom `-` indicator remains visible; cursor sits idle on left; subtle radial mist/halo hints on right edge in frame 006. | **[OBSERVED]** |
| `3.5s–4.5s` (Frames 007–009) | Hero Entrance Choreography | **1) Petal Wind Burst:** Large out-of-focus foreground petals and sharp midground pink cherry blossom petals sweep diagonally from right/bottom-right toward left/top-left (`frame_007` → `009`). **2) Ink-Wash Wipe Reveal:** `D.A.D`, pine tree, mountains, maple branch, and hanging tags appear at full contrast first (`frame_008`), followed immediately by a feathered organic ink/mist wipe revealing the eyebrow, subheading (`Websites that bring art and purpose together`), body paragraph, and `LET'S TALK ↗` button (`frame_008` → `010`). | **[OBSERVED]** |
| `5.0s–6.5s` (Frames 010–013) | Hero → Scroll Exit | User begins scrolling downward. `D.A.D` display text and hero copy translate upward while foreground mountains/hanging tags shift at a slightly different vertical rate (parallax). | **[OBSERVED]** (translation) / **[INFERRED]** (multi-layer parallax differential) |
| `7.0s–8.5s` (Frames 014–017) | Work Section Intro | `Work` heading + horizontal ink-wash brush horizon + stylized brush mark reveal via soft feathered mask (`frame_014` → `016`), while a pink cherry blossom branch enters on the right and a thick bare trunk tip rises from the bottom-left (`frame_015`–`017`). | **[OBSERVED]** |
| `9.0s–19.5s` (Frames 018–039) | Work Showcase (Horizontal Branch Track) | A massive horizontal ink-wash cherry branch pans continuously across the viewport as vertical scrolling progresses (`Big Blue` → `Arximastoras` → `MGM` → `ALL WORK ↗`). A swallow bird flies/flutters beside the branch (`frame_019`–`020`), then perches on the branch (`frame_028`, `035`). Each project frame reveals in two coordinated layers: **1)** intersecting hairline border rules + corner crosshairs appear around the frame, and **2)** the laptop mockup & copy wipe in via a diagonal organic ink-wash mask (`frame_019` → `020`, `frame_028` → `030`, `frame_032` → `033`). | **[OBSERVED]** |
| `16.0s–16.5s` (Frame 033) | Button Hover Interaction | Cursor hovers over `THE PROJECT'S STORY ↗` button at bottom of `Arximastoras` card: a black sumi-e ink brush fill sweeps right-to-left (or across the button) while text inverts to white. Browser status bar previews URL `https://d-a-d.gr/en/portfolio/arximastoras/`. | **[OBSERVED]** |
| `19.5s–24.5s` (Frames 040–049) | Services / Process Section | `ALL WORK ↗` dark button centers cleanly between Work and Services (`frame_040`). Left column (`Designing and building websites` + intro + ink water-ripple graphic + `MEETING · FIGMA · WORDPRESS`) stays anchored/sticky while right column items (`Custom WordPress`, `UI/UX design`, `Website redesign`, `Technical SEO`) scroll upward and reveal sequentially with feathered right-to-left/top-to-bottom ink masks. | **[OBSERVED]** |
| `24.5s–26.5s` (Frames 050–053) | Profile / About Transition | Warm blush-pink atmospheric wash blooms across the canvas (`frame_048` → `050`). Right-anchored cherry tree rises (`frame_050`), followed by a meditating figure seated on an ink stone emerging from mist (`frame_052`), while left column reveals `An artist in the digital world`, `10 YEARS`, `100+ PROJECTS`, and `MY PROFILE ↗`. | **[OBSERVED]** |
| `27.0s–31.6s` (Frames 054–063) | Dark Moonlit Lake Footer | Smooth dark sumi-e gradient rises from the bottom (`frame_052` → `055`), replacing the blush wash with a nocturnal ink-wash lake scene: distant silhouetted mountains, glowing full moon, bright water reflections, and foreground sakura branch (`frame_056` → `058`). `It starts with a conversation` and `LET'S TALK ↗` wipe in (`frame_057`–`058`), while footer columns (`D.A.D.`, email, social icons, `PAGES`, `SKILLS`) settle below. Gentle falling sakura petals continue drifting across the dark water; one petal lands/rests in the lower-left dark ink area (`frame_060`–`063`). | **[OBSERVED]** |

---

## 3. Summary of Verified vs Inferred vs Unverified Behaviors

### 3.1 Directly Observed `[OBSERVED]`
- **Continuous Ambient Petals:** Drifting sakura petals of varied depth/blur (large soft foreground petals during hero burst; small crisp petals drifting down in Profile and Footer).
- **Organic Ink-Mask Text & Media Reveals:** Text blocks and project visuals never simply fade (`opacity: 0 -> 1`) or pop in; they appear through soft, feathered, irregular ink-wash / watercolor masks (`frame_008`, `010`, `015`, `019`, `028`, `044`, `058`).
- **Two-Stage Card/Frame Entry:** Hairline borders/rules draw or appear around content before/as the inner media wipes in (`frame_019`, `028`).
- **Ink-Sweep Button Hover:** `THE PROJECT'S STORY` fills with an irregular black brush-edge sweep rather than a flat CSS color swap (`frame_033`).
- **Scroll-Linked Horizontal Branch Panning:** Vertical scroll drives horizontal translation across the Work branch track (`frame_018`–`039`).
- **Tonal Canvas Transitions:** Seamless atmospheric washes (warm paper → blush sakura mist → nocturnal ink-black lake) bridge sections without hard horizontal borders (`frame_048`–`056`).
- **Persistent Minimal Scroll/Dock Pill:** Centered bottom `-` indicator visible throughout the scroll (`frame_001`–`063`).

### 3.2 Inferred from Visual Evidence `[INFERRED]`
- **Smooth Momentum Scrolling:** The browser scrollbar thumb moves smoothly with inertia and no stepped jumps across 60fps frames, indicating a smooth-scroll engine (e.g., Lenis or custom wheel lerping).
- **Multi-Layer Parallax Speeds:** Background mountains, branches, typography, and floating petals separate at slightly different vertical velocities during Hero exit (`frame_010`–`013`) and Footer entry (`frame_054`–`057`).
- **SVG/CSS Masking or Canvas Compositing for Ink Wipes:** The jagged/cloudy feathered transition boundary on `frame_019` and `frame_033` is characteristic of either an animated CSS `mask-image` (brush sprite/gradient) or WebGL/Canvas alpha-mask shader.
- **Easing Language:** Entrances decelerate smoothly (`power3.out` / `cubic-bezier(0.22, 1, 0.36, 1)` feel) with zero bouncy/elastic overshoot.

### 3.3 Could Not Be Verified `[UNVERIFIED]`
- **Route/Page Transitions:** Clicking `THE PROJECT'S STORY`, `ALL WORK`, `MY PROFILE`, `Skills`, or `CONTACT` was not performed in the 31.66s recording, so multi-page transitions (or modal vs route behavior) cannot be observed.
- **Navbar Anchor Behavior & Sticky State:** Top navbar disappears off-screen during initial scroll (`frame_010`–`012`); whether hovering/scrolling up reveals a floating nav or whether the bottom `-` pill opens a menu is unverified.
- **Cursor Interactions:** Standard OS arrow/pointer (`frame_028`–`033`) is visible; no custom magnetic cursor replacement was observed, though subtle hover ink-sweeps occur on buttons.
- **Mobile & Reduced-Motion Adaptation:** Recording is desktop-only (`3420 × 2224`); mobile stacking, touch scrub fallback, and `prefers-reduced-motion` behavior are unverified in the video.

---

## 4. Mapping D.A.D. Motion Language onto Kunal's Approved Visual Mockup

Per `rules.md` §1–2, **we preserve Kunal's exact vertical alternating layout from `approved-portfolio.png`** while applying D.A.D.'s motion language:

| Kunal Mockup Element | D.A.D. Animation Technique to Apply | Implementation Notes |
|---|---|---|
| **Global Smooth Scroll** | Momentum smooth scrolling (`[INFERRED]` Lenis) | Single `gsap.ticker` loop driving `lenis.raf(t * 1000)` + `ScrollTrigger.update` (`gsap-web` pattern). Disabled under `prefers-reduced-motion`. |
| **Hero Initial Entrance** | Diagonal sakura petal burst + sequenced ink-mask & depth reveal (`[OBSERVED]` frames 007–010) | 1) Paper texture (`0.0s`) → 2) Distant mountains & red sun (`0.1s`) → 3) Ink halo scale/reveal + Kunal portrait slide/mask (`0.25s`) → 4) `機械学習 —`, `KUNAL.`, subtitle, and CTAs (`0.4s–0.75s`) → 5) Gentle petal wind burst. Total load choreography ~`1.1s` (no blank screen stall). |
| **Hero Multi-Layer Parallax** | Differential scroll speeds (`[INFERRED]` + `docs/animations.md`) | `mountains-far` (`0.15x`), `red-sun` (`0.25x`), `pagoda` (`0.35x`), `halo-circle` (`0.4x`), `character` (`0.55x`), foreground `brush-wave` (`0.75x`), `branch-top-left` (`0.85x`), `KUNAL.` text (`1.0x`). |
| **Global Falling Petals** | Ambient drifting & rotating sakura petals (`[OBSERVED]` frames 007–009, 058–063) | Lightweight `<canvas>` or ≤15 GPU-composited sprite nodes (`transform` + `opacity` only), paused/reduced on mobile and stopped under `prefers-reduced-motion`. Never obstruct hero headline or project text. |
| **About Section** | Soft ink-mask / opacity+translate reveal (`[OBSERVED]` frames 048–052) | `About —`, bio paragraph, and right metadata column reveal cleanly as section enters viewport (`start: "top 80%"`); left sakura twig translates softly. |
| **Projects `01`–`04` (Alternating)** | Scrolled scene entrances + parallax anchor layers (`[OBSERVED]` mask wipes + `docs/animations.md`) | **Important:** Keep Kunal's vertical alternating left/right composition (`approved-portfolio.png`), NOT D.A.D.'s horizontal branch carousel! Animate each project's `01 /` brush numeral, hairline slash draw, title + description ink-mask reveal, staggered pill tags, and independent background/foreground illustration parallax (`house_lake` vs `mountain_fuji`; `torii` vs distant mist; `moon` vs `moon_scene` grass). |
| **Buttons & Project Links (`↗`)** | Ink-sweep hover micro-interaction (`[OBSERVED]` frame 033) | `Explore Projects ↗`, project `↗` arrows, and footer links use a smooth brush/clip-path fill or directional arrow shift (`translate(2px, -2px)`). |
| **Project 04 → Footer Transition** | Continuous dark ink horizon rise (`[OBSERVED]` frames 054–058) | The dark grassy hill under Project 04 (`Moon Scene`) flows seamlessly into the full-width dark sumi-e Footer ridge (`#111010`), revealing `——— つながる ———`, `Let's build something intelligent.`, and the 3 social links. |
