# Reference Analysis — Approved Mockup & D.A.D. Benchmark

> **Phase 01 Deliverable** | Visual Acceptance Benchmark: `refrences/approved-portfolio.png` | Motion & Interaction Benchmark: `refrences/DAD-refrence.mov` (`https://d-a-d.gr/en/`)

---

## 1. Executive Framing

This project combines two authoritative sources with distinct responsibilities:

1. **Visual Design Specification (`refrences/approved-portfolio.png`)**: Defines the exact layout, composition, typography, color palette, Japanese sumi-e illustration placement, section hierarchy, whitespace, and footer composition for Kunal's portfolio. It is the **non-negotiable visual acceptance benchmark**.
2. **Motion & Interaction Reference (`refrences/DAD-refrence.mov` / `https://d-a-d.gr/en/`)**: Defines the scroll feel, ink-wash mask reveals, multi-layer parallax depth, floating cherry blossom petals, and continuous illustrated transitions.

Where any third-party design pattern or generic template conflicts with `refrences/approved-portfolio.png`, `rules.md`, or `docs/design.md`, **the approved mockup and `rules.md` take absolute priority**.

---

## 2. Detailed Visual Analysis of `refrences/approved-portfolio.png`

**File Properties:** `1024 × 1536 px` RGB PNG (2:3 vertical full-page composition, no alpha channel).

### 2.1 Overall Composition & Visual Hierarchy
The page reads as a single, continuous Japanese sumi-e scroll painting on warm washi paper (`#F8F1E8`), anchored by three major tonal/spatial zones:
- **Upper Zone (Hero & About):** Bright warm paper (`#F8F1E8`), asymmetrical right-weighted anime samurai/scholar portrait framed by a circular ink enso/halo, balanced by left-aligned oversized serif display typography (`KUNAL.`) and a top-left cherry blossom branch.
- **Middle Zone (Selected Projects):** Light parchment/mist paper (`#F8F1E8` transitioning through `#E6D8CC` mist), featuring an editorial intro on the left (`Selected Projects.`) followed by four alternating left/right project entries (`01` through `04`), each anchored by a sumi-e landscape scene on the opposite horizontal side.
- **Lower Zone (Footer / Contact):** Dramatic transition into dark sumi-e charcoal/ink (`#111010` / `#2B2B2B`), framed by a silhouetted figure gazing at a glowing full moon over tall grass on the left, a distant pagoda on the right, and centered closing typography (`Let's build something intelligent.`).

### 2.2 Whitespace, Spacing & Rhythm
- **Uncluttered Breathing Room:** Roughly 40–50% of the viewport surface at any scroll depth remains open textured paper or soft mist.
- **No Borders, Boxes, or Cards:** Projects are **not** enclosed in cards, containers, or grids. Text floats directly on the paper background next to organic sumi-e ink illustrations, separated by generous vertical spacing and mist fades.
- **Asymmetric Balance:** Every major band uses deliberate left/right asymmetry (e.g., Hero text left / Character right; Project `01` text center-left / Waterfall right; Project `02` Lakehouse left / Text right; Project `03` Text left / Torii right; Project `04` Moon silhouette left / Text right).

### 2.3 Color Palette & Paper Texture
Observed in `approved-portfolio.png` and codified in `docs/design.md` (and `assests/image copy.png` swatch bar):

| Token | Hex | Visual Role in Approved Mockup |
|---|---|---|
| **Warm Paper** | `#F8F1E8` | Global textured washi paper background across Hero, About, and Projects |
| **Parchment** | `#E6D8CC` | Subtle tonal shading, mist gradients, and soft background depth |
| **Charcoal** | `#2B2B2B` | Primary display/body text, ink-wash mountains, character linework, dark CTA fill |
| **Ink Black** | `#111010` | Deep foreground ink hills, footer ground, primary dark button (`Explore Projects`), silhouette accents |
| **Sakura Red** | `#D56B6B` | Accent period (`.`) after `KUNAL.`, `Selected Projects.`, project titles (`01`–`04`), and `Let's build something intelligent.`, active nav underline (`Home`), cherry blossom blooms/petals, red sun, torii gate, Japanese eyebrow rules |
| **Muted Grey** | `#77716B` | Secondary descriptive copy, subtle pill tag borders/text, divider hairlines |

**Texture:** Fine organic washi paper fiber/grain subtly permeates the `#F8F1E8` canvas, softening edges so ink illustrations appear painted *into* the paper rather than pasted on top.

### 2.4 Typography & Text Hierarchy
1. **Nav Links (Top Right):** Clean, light-weight serif/humanist sans (`Home`, `Projects`, `About`, `Contact`) with wide comfortable spacing, active `Home` underlined in `#D56B6B`, followed by monochrome GitHub and LinkedIn icons.
2. **Japanese Section Eyebrows:** Small, muted uppercase-track feel Japanese labels paired with thin `#D56B6B` horizontal rules:
   - Hero: `機械学習 ———`
   - Projects: `プロジェクト ———`
   - Footer/Contact: `——— つながる ———`
3. **Hero Display Headline (`KUNAL.`):** Massive, high-contrast editorial serif (`#2B2B2B` with `#D56B6B` period `.`), tight baseline, commanding top-left presence.
4. **Hero Subheadline:** Italic editorial serif (`Building intelligent systems through machine learning.`) on two lines.
5. **Section Headlines (`About`, `Selected Projects.`):** Large editorial serif (`#2B2B2B`), `About` followed by a thin horizontal `#D56B6B` accent dash; `Selected Projects.` ending in a `#D56B6B` period.
6. **Project Numerals (`01`, `02`, `03`, `04`):** Large calligraphic brush-style italic numerals (`01`–`04`) paired with a long diagonal hairline slash (`/`) separating the numeral from the project title block.
7. **Project Titles & Copy:** Medium-large editorial serif titles ending in a `#D56B6B` period, concise 1–2 line italic serif description below, followed by compact rounded-pill technology tags (`border: 1px solid #77716B/40`, subtle translucent fill) and a trailing `↗` arrow link.
8. **Footer Closing Headline:** Large light-toned (`#F8F1E8`) editorial serif (`Let's build something intelligent.`) with a `#D56B6B` period, above horizontal icon+label links (`GitHub ↗`, `LinkedIn ↗`, `Email ↗`).

### 2.5 Section-by-Section Breakdown of `approved-portfolio.png`

| Section | Left Side | Center / Bridge | Right Side | Transitions & Motifs |
|---|---|---|---|---|
| **Navbar** | Empty open paper (below cherry branch) | — | `Home` (red underline), `Projects`, `About`, `Contact`, GitHub icon, LinkedIn icon | Transparent overlay on top paper |
| **Hero** | Top-left overhanging cherry blossom branch; `機械学習 —`; `KUNAL.`; italic subtitle; `Explore Projects ↗` (dark pill button) + `About Me ↓` (underlined link) | Red textured sun rising behind mid-ground pagoda hill; misty layered mountain range spanning full width | Circular sumi-e ink halo behind monochrome ink-wash portrait of Kunal (curly hair, glasses, subtle moustache, kimono/haori, katana hilt over left shoulder) | Foreground ink mountain ridge sweeps diagonally upward under the portrait, bleeding seamlessly into mist |
| **About** | `About —` (red rule) + small left-edge cherry blossom twig | Concise 3-line bio mentioning Newton School of Technology, Bengaluru | Vertical hairline divider; Graduation cap icon (`B.Tech in CS & AI` / `Newton School of Technology`); Map pin icon (`Bengaluru, India`) | Soft mist mountain layer below separates About from Projects |
| **Projects Header** | `プロジェクト —`, `Selected Projects.`, 2-line subtitle | Open paper space | Distant misty mountain silhouettes | Smooth mist overlap |
| **Project 01** | Open paper / transition from header | `01 /` + `Axiom Intelligence.` + description + pills (`FastAPI`, `React`, `ML`, `NLP`) + `↗` | Cliffside pagoda with waterfall and red cherry blossom trees | Cliff mist blends leftward into paper |
| **Project 02** | Lakeside traditional Japanese house with pine trees & water reflections | Mt. Fuji snow-capped peak centered in misty background | `02 /` + `House Price Prediction.` + description + pills (`Python`, `Scikit-learn`, `Pandas`) + `↗` | Mist below Mt. Fuji connects lakehouse to next scene |
| **Project 03** | `03 /` + `Placement Status Predictor.` + description + pills (`Logistic Regression`, `SVC`, `Decision Tree`) + `↗` | Open misty valley | Silhouette traveler with staff facing a vermilion/sakura Torii gate under an overhanging cherry blossom tree | Ground ridge fades softly into mist |
| **Project 04** | Dark hill silhouette with tall grass, seated samurai/traveler gazing at large full moon | Misty ridge linking to dark footer swell | `04 /` + `Movie Recommendation.` + description + pills (`TF-IDF`, `Cosine Similarity`, `NLP`) + `↗` | Dark moonlit hill curves downward across the entire width to form the Footer ground |
| **Footer / Contact** | Moonlit dark hill continuation & falling petal | `——— つながる ———`, `Let's build something intelligent.`, `GitHub ↗` · `LinkedIn ↗` · `Email ↗` | Distant dark pagoda nestled in misty ink hills | Dark ink wash fades naturally at bottom edge |

---

## 3. Comparison with D.A.D. Reference (`refrences/DAD-refrence.mov` & `https://d-a-d.gr/en/`)

### 3.1 What D.A.D. Provides (Interaction & Motion Language)
Inspecting all 63 extracted frames across the 31.66s `DAD-refrence.mov` (`3420 × 2224`, 60fps capture):
- **Aesthetic Kinship:** Warm paper ground, charcoal sumi-e mountains, ink pine/sakura branches, Japanese kanji/kana decorative markers, oversized hero display lettering (`D.A.D`), minimal top-right navigation, dark moonlit lake footer (`It starts with a conversation`).
- **Motion Signature:**
  - Diagonal sakura petal wind-burst on initial page reveal.
  - Ink-wash / feathered brush mask wipes for typography, imagery, and button hover fills (`THE PROJECT'S STORY ↗`).
  - Continuous horizontal/scroll-linked illustrated storytelling (a spanning ink branch linking projects, perched/flying swallow bird, continuous falling petals).
  - Smooth momentum scrolling with subtle floating bottom scroll-indicator pill.
  - Smooth light-to-dark ink transition into the moonlit footer.

### 3.2 Structural Differences (Where Kunal Mockup Takes Priority)
Per `rules.md` §2 & §9, **we do NOT copy D.A.D.'s layout structure** where it differs from `approved-portfolio.png`:

| Aspect | D.A.D. Reference | Approved Kunal Mockup (Authoritative) |
|---|---|---|
| **Hero Focal Point** | Centered giant `D.A.D` + hanging wooden skill tags (`CUSTOM WORDPRESS`, etc.) | Left-aligned `KUNAL.` + right-side anime character portrait in ink halo + red sun & pagoda |
| **Project Presentation** | Horizontal branch track with bordered rectangular screenshot frames & crosshair ticks | Vertical alternating left/right editorial typography (`01 /`–`04 /`) anchored by borderless sumi-e landscape scenes (`waterfall_cliff`, `house_lake`, `torii`, `moon_scene`) + pill tech tags |
| **Services / Skills Section** | Dedicated 2-column Services section (`Designing and building websites`) | **Omitted** — Kunal mockup goes directly from Hero → About → Selected Projects → Contact/Footer |
| **About / Profile Section** | Metrics (`10 YEARS`, `100+ PROJECTS`) + meditating figure on right | Concise 3-column horizontal About band (`About —` | bio text | degree & location metadata) |
| **Accent Color** | Monochrome charcoal + soft blush pink sakura | Warm paper `#F8F1E8` + Charcoal `#2B2B2B` + distinct **Sakura Red `#D56B6B`** periods, rules, sun, blooms, active underline |

---

## 4. Documented Conflicts & Discrepancies Across Project Docs

Per instructions, conflicts are reported explicitly rather than silently resolved:

1. **About Section Copy & Metadata (`docs/content.md` vs `refrences/approved-portfolio.png`):**
   - `docs/content.md` (§4) suggests: *"I'm Kunal, a computer science student exploring the intersection of machine learning, artificial intelligence and software engineering. I enjoy turning ideas into working systems and continuously experimenting with new technologies."* with no college/location metadata.
   - `refrences/approved-portfolio.png` explicitly displays: *"I'm Kunal, an undergraduate at Newton School of Technology, Bengaluru, exploring the intersection of machine learning, backend systems and real-world applications."* alongside `B.Tech in CS & AI / Newton School of Technology` and `Bengaluru, India`.
   - *Rule Check:* `rules.md` §9 places `approved-portfolio.png` (Priority 2) above `CONTENT.md` (Priority 5) for visual appearance, while `CONTENT.md` governs copy. User confirmation is requested on which exact About bio text and whether to keep the education/location column.

2. **Project 04 Title (`rules.md` / `approved-portfolio.png` vs `README.md` / `docs/content.md`):**
   - `approved-portfolio.png`, `rules.md` §6, and `docs/design.md` §7 list Project 04 as **`Movie Recommendation`** (or `Movie Recommendation.` in the mockup).
   - `README.md` and `docs/content.md` §5 (`Name:` field) list **`Movie Recommendation System`**.

3. **Project Tag Pills (`refrences/approved-portfolio.png` vs `docs/content.md` & GitHub Repos):**
   - `approved-portfolio.png` shows exact technology pills:
     - 01 Axiom: `FastAPI`, `React`, `ML`, `NLP` (repo also uses Python, TypeScript, PostgreSQL).
     - 02 House Price: `Python`, `Scikit-learn`, `Pandas`.
     - 03 Placement: `Logistic Regression`, `SVC`, `Decision Tree` (repo also uses KNN, GaussianNB).
     - 04 Movie Recommendation: `TF-IDF`, `Cosine Similarity`, `NLP` (**note:** GitHub repo currently only has `README.md` and `LICENSE`, no implemented code yet).

4. **Hero CTA Buttons (`docs/design.md` vs `docs/content.md` vs `approved-portfolio.png`):**
   - `approved-portfolio.png` & `docs/content.md` show two CTAs: `Explore Projects ↗` and `About Me ↓`. `docs/design.md` §5 mentions only "Project navigation CTA". Mockup & `content.md` agree on two CTAs.

5. **File/Folder Spelling & Path Mismatches (`docs/` vs Actual Workspace):**
   - `docs/refrence.md` references `reference/approved-portfolio.png` and `reference/dad-reference.mov`; actual workspace paths are `refrences/approved-portfolio.png` and `refrences/DAD-refrence.mov`.
   - `docs/assets.md` assumes isolated files inside `public/assets/...`; actual workspace has `assests/` containing 4 collage sheets (`image.png`, `image copy.png`, `image copy 2.png`, `image copy 3.png`).
   - `rules.md` §9 cites uppercase filenames (`RULES.md`, `DESIGN.md`, `ANIMATIONS.md`, `CONTENT.md`, `ARCHITECTURE.md`), whereas actual files are `rules.md` and lowercase `docs/*.md`.

6. **Social Links (`docs/content.md` vs `approved-portfolio.png` & GitHub Profile):**
   - `docs/content.md` marks LinkedIn and Email as `"To be provided."` and forbids inventing links.
   - `approved-portfolio.png` visually includes GitHub & LinkedIn icons in the navbar and `GitHub ↗`, `LinkedIn ↗`, `Email ↗` in the footer.
   - Kunal's public GitHub profile (`https://github.com/Kunal-net/Kunal-net/blob/main/README.md`) publicly lists `www.linkedin.com/in/kunal-suryavanshi-7256533ba` and `mailto:bhawikakunal@gmail.com`. User approval is required before wiring these into the portfolio.
