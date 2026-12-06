# Asset Audit — Existing Inventory, Quality & Section Mapping

> **Phase 01 Deliverable** | Audited Directory: `assests/` (preserved untouched per project rules)

---

## 1. Critical Finding Summary

**NONE of the four files currently in `assests/` are production-ready individual web assets.**

Visual and pixel-level inspection confirms that all four PNG files in `assests/` are **1536 × 1024 multi-illustration collage sheets (sprite boards)** with embedded English filename captions printed directly beneath each illustration (e.g., `character.png`, `halo_circle.png`, `sun.png`, etc.). Furthermore:

1. `assests/image copy 2.png` and `assests/image copy 3.png` are **byte-for-byte identical duplicates** (SHA-1 `6187b3e9cfbb325046b14e9dee5cad5d44279212`).
2. Although all four files are encoded as `RGBA`, **0.00% of pixels are fully opaque (`alpha == 255`)**—instead, the alpha channel contains near-transparent background values (`alpha = 0` to `2`) or soft semi-transparent edges (`max alpha = 253–254`), and `image copy.png` contains white-rounded-card frames (`(255, 255, 255, 1)`) around each tile plus a `color_palette.png` swatch strip at the bottom.
3. None of the four files match the expected directory structure or individual filenames listed in `docs/assets.md` (`public/assets/character/character.png`, `public/assets/landscapes/...`, etc.).
4. **No project-specific screenshots or artwork** (`axiom-preview.png`, `house-price-preview.png`, `placement-preview.png`, `movie-recommendation-preview.png`) exist anywhere in the workspace yet.

---

## 2. File-by-File Inventory (`assests/`)

| Filename | Type | Dimensions | Aspect Ratio | File Size | SHA-1 Hash | Alpha / Transparency | Structure | Production Suitability |
|---|---|---|---|---|---|---|---|---|
| `image.png` | PNG (RGBA, 8-bit sRGB) | 1536 × 1024 | 3:2 (1.50) | 2,022,008 B (~1.9 MB) | `997cc38f303676aec92026caeba0622db757c377` | `alpha` 0–254; 47.38% `alpha=0`, 52.62% `alpha=1..254`, 0% `alpha=255`; corner `(0,0,0,0)` | **Collage Sheet (15 items)** arranged in 4 rows with text labels underneath | **Not ready as-is.** Best candidate source for extracting clean transparent sprites (cleanest separation between illustrations, no rounded card boxes around tiles) |
| `image copy.png` | PNG (RGBA, 8-bit sRGB) | 1536 × 1024 | 3:2 (1.50) | 2,574,656 B (~2.5 MB) | `97936998eda3d330cf8e788d3400d4f90a87dfa0` | `alpha` 0–253; 9.17% `alpha=0`, 90.83% `alpha=1..253`; corner `(255,255,255,1)` | **Collage Sheet (16 tiles + 5 palette swatches)** inside faint card boxes with labels | **Not ready as-is.** Useful specifically because it includes **4 unique elements absent or merged in `image.png`**: standalone `moon.png` (without grass/silhouette), split `branch_left.png` & `branch_right.png`, `grass.png`, and `color_palette.png` hex reference (`#F8F1E8`, `#E6D8CC`, `#2B2B2B`, `#000000`, `#D56B6B`). Note: `character.png` here has top hair slightly clipped at card top edge! |
| `image copy 2.png` | PNG (RGBA, 8-bit sRGB) | 1536 × 1024 | 3:2 (1.50) | 3,179,728 B (~3.0 MB) | `6187b3e9cfbb325046b14e9dee5cad5d44279212` | `alpha` 0–253; 0.00% `alpha=0` (1 pixel), ~100% `alpha=2..253`; corner `(0,0,0,2)` | **Collage Sheet (14 items)** in 4 rows with text labels | **Not ready as-is.** Contains useful **additional layers** not present in `image.png` (`mountains_layer_2.png`, `ground_mist.png`, `ink_stroke.png`, standalone `red_sun.png` without mountain silhouette, `torii.png` WITH full sakura canopy matching the approved mockup!). Requires alpha cleanup (`alpha <= 5` threshold) and label-free cropping |
| `image copy 3.png` | PNG (RGBA, 8-bit sRGB) | 1536 × 1024 | 3:2 (1.50) | 3,179,728 B (~3.0 MB) | `6187b3e9cfbb325046b14e9dee5cad5d44279212` | Identical to `image copy 2.png` | **Exact byte-for-byte duplicate** of `image copy 2.png` | **Duplicate** — do not use separately |

---

## 3. Detailed Breakdown of Collage Sub-Assets & Variations

Comparing all three distinct collage sheets (`image.png`, `image copy.png`, `image copy 2.png`) against `refrences/approved-portfolio.png` reveals meaningful visual variations that determine which sheet each sprite should be extracted from in Phase 02:

### 3.1 Character & Hero Elements
- **`character.png` (Main Anime Portrait — Curly hair, glasses, subtle moustache, kimono, katana):**
  - Present in all 3 sheets.
  - **`image.png` / `image copy 2.png`** preserve the full top curl silhouette cleanly (`image copy.png` clips the top of the hair against the tile border).
  - **Resolution concern:** Within a `1536 × 1024` sheet, the character tile occupies roughly ~`350 × 330 px`. For a Retina (`2x`) hero portrait at ~`450–550 px` CSS width, `350 px` native width will soften/blur if scaled up without AI upscaling or higher-res re-export.
- **`halo_circle.png` / `hero_circle.png` (Circular Sumi-e Ink Halo):**
  - Present in all 3 sheets; clean circular brush ring (`~310 × 310 px` in sheet). Matches `approved-portfolio.png`.
- **`sun.png` vs `red_sun.png` (Hero Red Sun):**
  - `image.png` (`sun.png`): Red sun partially behind a grey ink mountain peak + mist.
  - `image copy.png` (`sun.png`): Red sun behind soft mist clouds.
  - `image copy 2.png` (`red_sun.png`): **Isolated textured red sun** (no mountain attached) — ideal for independent parallax layer separation!
- **`cherry_branch_top.png` / `branch_left.png` / `branch_right.png`:**
  - `image.png` & `image copy 2.png`: Thick dark-ink cherry blossom branch extending from upper right to left (`cherry_branch_top.png`). Note: in `approved-portfolio.png`, the top-left Hero branch extends from the **top-left corner** rightward (horizontally mirrored or sourced from `branch_left.png` in `image copy.png`!). `image copy.png` explicitly includes **`branch_left.png`** (extends from bottom-left upward/rightward) and **`branch_right.png`** (small right-side branch).

### 3.2 Landscapes & Architectural Scenes
- **Background Mountains (`mountains_layer_1.png`, `mountains_layer_2.png`, `mountains_bg.png`, `ground_mist.png`, `mist_clouds.png`):**
  - `image.png` has `mountains_layer_1.png` (medium contrast) and `mist_clouds.png`.
  - `image copy.png` has a wider panoramic `mountains_bg.png`.
  - `image copy 2.png` has **`mountains_layer_1.png`** (darker foreground ridge), **`mountains_layer_2.png`** (lighter misty background peaks), and **`ground_mist.png`** (low horizon mist ridge) — giving **3 distinct parallax mountain depths**!
- **`pagoda.png` / `pagoda_small.png`:**
  - Present in all 3 sheets. Matches the Hero mid-ground pagoda hill (`approved-portfolio.png` below red sun) and the Footer bottom-right distant pagoda.
- **`waterfall_cliff.png` / `pagoda_waterfall.png` (Project 01 Visual Anchor):**
  - Present in `image.png` (`waterfall_cliff.png`) and `image copy.png` (`pagoda_waterfall.png`). **Absent from `image copy 2.png`.**
  - `image.png` (`waterfall_cliff.png`) closely matches the right-side cliff, pagoda, waterfall, and sakura tree beside **01 Axiom Intelligence** in `approved-portfolio.png`.
- **`mountain_peak.png` / `mountain_fuji.png` / `fuji_mountain.png` (Project 02 Background):**
  - Present in all 3 sheets. Snow-capped Mt. Fuji ink wash rising from mist, matching the center-left mountain behind **02 House Price Prediction**.
- **`house_lake.png` (Project 02 Foreground Visual Anchor):**
  - Present in all 3 sheets. Traditional Japanese lakeside house with warm lit shoji windows, pine trees, and water reflections, matching **02 House Price Prediction** left side.
- **`torii_figure.png` vs `torii.png` (Project 03 Visual Anchor):**
  - `image.png` (`torii_figure.png`): Traveler + Torii gate *without* the overhanging cherry blossom tree.
  - `image copy.png` & `image copy 2.png` (`torii.png`): Traveler + Torii gate **WITH** the overhanging cherry blossom tree — **this matches `approved-portfolio.png`!** (`image.png` is missing the cherry tree above the Torii gate).
- **`moon_silhouette.png` / `figure_moon.png` / `moon_scene.png` + `moon.png` + `grass.png` (Project 04 & Footer):**
  - `image.png`, `image copy.png`, `image copy 2.png` all have the seated figure + grass + full moon composition (`moon_scene.png`), matching **04 Movie Recommendation** left side / upper Footer transition.
  - `image copy.png` uniquely also provides **isolated `moon.png`** and **isolated `grass.png`** for multi-layer parallax separation!

### 3.3 Decorative Ink Strokes & Petals
- **`petals.png`:** Present in all 3 sheets (7–8 individual crimson/sakura-red painted petals at varied angles/sizes). Must be sliced into individual petal sprites (or SVG/Canvas textures) for falling particle animation.
- **`brush_wave.png` / `brush_stroke.png` / `ink_stroke.png`:**
  - `image.png` (`brush_wave.png`): Curved thick-to-thin sumi-e wave stroke (matches Hero foreground ridge / section transition strokes).
  - `image copy 2.png` (`brush_wave.png` + `ink_stroke.png`): Two distinct broad horizontal brush sweeps for dark hill contours and footer/section transitions.
- **`paper_texture.jpg` (embedded tile inside `image.png` and `image copy.png`):**
  - Tiny rectangular swatch (`~280 × 140 px`) inside the collage sheets — **far too low-resolution** to tile cleanly across a full `1440px+` website without visible seams or blurriness.

---

## 4. Asset-to-Section Mapping

| Website Section | Required Visual Asset | Best Source in `assests/` | Target `public/assets/` Path (Phase 02) | Status / Action Needed |
|---|---|---|---|---|
| **Global Canvas** | Washi paper texture (`#F8F1E8`) | `paper_texture` tile in `image.png` (too small) | `public/assets/textures/paper-texture.webp` | **Missing high-res seamless asset** (synthesize seamless SVG noise + subtle high-res tile or acquire seamless texture) |
| **Hero — Top Left** | Cherry blossom branch | `branch_left.png` (`image copy.png`) or mirrored `cherry_branch_top.png` (`image.png`) | `public/assets/cherry-blossoms/branch-top-left.webp` | Extract cleanly, remove caption, check edge crop (top-left of `approved-portfolio.png` hangs from top-left edge) |
| **Hero — Character** | Kunal anime portrait | `character.png` (`image.png` or `image copy 2.png`) | `public/assets/character/character.webp` | Extract cleanly (`~350px` wide in sheet; **needs 2x–4x clean upscaling** or original HD export) |
| **Hero — Halo** | Circular ink-wash halo | `halo_circle.png` (`image.png` / `image copy 2.png`) | `public/assets/character/halo-circle.webp` | Extract cleanly on true alpha |
| **Hero — Midground** | Red Sun (isolated) | `red_sun.png` (`image copy 2.png`) | `public/assets/atmospheric/red-sun.webp` | Extract cleanly, normalize alpha |
| **Hero — Midground** | Pagoda on hill | `pagoda.png` (`image.png` / `image copy 2.png`) | `public/assets/landscapes/pagoda.webp` | Extract cleanly (reusable in Hero & Footer bottom-right) |
| **Hero — Background** | Layered mountains (2–3 depths) | `mountains_layer_1.png`, `mountains_layer_2.png` (`image copy 2.png`), `mountains_bg.png` (`image copy.png`) | `public/assets/landscapes/mountains-far.webp`, `mountains-mid.webp` | Extract & horizontally extend/fade edges seamlessly |
| **Hero — Foreground** | Sweeping ink ridge under character | `brush_wave.png` (`image.png` & `image copy 2.png`) | `public/assets/atmospheric/brush-wave.webp` | Extract cleanly; combine with layered dark foreground ridge |
| **Global Particles** | Individual sakura petals | `petals.png` (`image.png` / `image copy 2.png`) | `public/assets/cherry-blossoms/petal-1..6.webp` | Slice each petal individually onto true transparent bounds |
| **About Section** | Small left cherry twig | Partial/cropped `branch_right.png` or `cherry_branch_top.png` | `public/assets/cherry-blossoms/branch-about.webp` | **Needs dedicated small left-edge twig crop** |
| **About → Projects Transition** | Ground mist & soft peaks | `ground_mist.png` (`image copy 2.png`), `mist_clouds.png` (`image.png`) | `public/assets/atmospheric/ground-mist.webp` | Extract & normalize faint alpha edges |
| **Project 01 (Axiom)** | Pagoda waterfall cliff + sakura | `waterfall_cliff.png` (`image.png`) | `public/assets/landscapes/waterfall-cliff.webp` | Extract cleanly (not in `image copy 2.png`) |
| **Project 02 (House Price)** | Lakeside house + Mt. Fuji | `house_lake.png` + `fuji_mountain.png` (`image.png` / `image copy 2.png`) | `public/assets/landscapes/house-lake.webp`, `mountain-fuji.webp` | Extract as **two separate layers** for parallax depth |
| **Project 03 (Placement)** | Traveler + Torii + Cherry tree | `torii.png` (`image copy 2.png`) | `public/assets/landscapes/torii.webp` | Must use `image copy 2.png` version (includes cherry tree) |
| **Project 04 (Movie Rec)** | Seated figure + tall grass + full moon | `moon_scene.png` (`image copy 2.png`) + `moon.png` & `grass.png` (`image copy.png`) | `public/assets/landscapes/moon-scene.webp`, `moon.webp`, `grass.webp` | Combine or layer isolated moon + figure/grass for parallax |
| **Footer / Contact** | Dark rolling hill, distant pagoda, mist | `ink_stroke.png` (`image copy 2.png`) + `pagoda.png` + CSS/SVG ink hill gradient | `public/assets/landscapes/footer-ridge.webp` | **Missing full-width dark footer hill illustration** (`ink_stroke.png` only covers part; needs wide high-res dark ink ridge or seamless layered composition) |

---

## 5. Missing Assets & Required Pre-Implementation Fixes

1. **Isolated Production Files:** All sprites must be sliced out of the 3 collage sheets (`image.png`, `image copy.png`, `image copy 2.png`), purged of embedded caption text, converted from near-zero alpha (`alpha=1..2` white/black halos) to crisp premultiplied-clean transparent PNG/WebP, and placed under `public/assets/` during **Phase 02**.
2. **Resolution Deficit (Critical):** Because each sub-illustration in a `1536 × 1024` sheet is only ~`300–550 px` wide, large desktop hero/landscape elements (`character`, `house_lake`, `torii`, `waterfall_cliff`, `mountain_fuji`, `mountains_bg`) will look soft on `1440px` / `2x Retina` screens unless **higher-resolution source exports** are provided by the user OR clean AI/vector-preserving upscaling (2x–4x) is approved in Phase 02.
3. **Missing Dedicated Assets:**
   - **High-resolution seamless `paper_texture` (`#F8F1E8`)**: Current swatch in collage is ~`280 × 140 px`.
   - **Full-width dark ink Footer landscape ridge**: Approved mockup shows a wide, continuous dark sumi-e slope spanning 100% of the footer beneath `Let's build something intelligent.` with a distant pagoda on the right.
   - **Project Preview Screenshots (if detail modals/pages are included)**: `docs/assets.md` lists `axiom-preview.png`, `house-price-preview.png`, `placement-preview.png`, and `movie-recommendation-preview.png` (none exist in workspace; Axiom has a demo video on GitHub, House Price & Placement have matplotlib/seaborn chart outputs inside `.ipynb`, Movie Recommendation has no code/visuals). Note: On the main homepage (`approved-portfolio.png`), projects do **not** show product screenshots—they use the 4 Japanese landscape scenes instead!
   - **Favicon / Brand Monogram SVG**: Needed for browser tab metadata (`KUNAL.`).
4. **Directory Note:** Keep `assests/` untouched as requested; extracted/optimized production assets will live in `public/assets/` during Phase 02.
