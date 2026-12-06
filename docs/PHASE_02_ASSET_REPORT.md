# Phase 02 — Asset Preparation & Inventory Report

> **Phase 02 Deliverable** | Source Directory: `assests/` (preserved untouched) | Output Directory: `public/assets/`

---

## 1. Summary of Asset Pipeline

All 4 files inside `assests/` (`image.png`, `image copy.png`, `image copy 2.png`, `image copy 3.png`) remain completely unmodified. Using deterministic extraction, alpha decontamination, caption-free cropping, and 3× detail-preserving Lanczos + subtle luminance-channel sharpening (`UnsharpMask(radius=1.0, percent=20–45, threshold=4)`), **27 production-ready WebP assets** were generated under `public/assets/`.

- **No AI regeneration or artistic alteration** was applied to the hero character or illustrations—preserving Kunal's exact curly hair, rectangular glasses, subtle thin moustache, kimono, katana, and sumi-e ink brushwork.
- **All 27 exported assets** were visually inspected on contact sheets composited against both **Warm Paper (`#F8F1E8`)** and **Ink Black (`#111010`)** to verify clean transparency, zero caption remnants, zero collage borders, and zero rectangular glow halos.
- **Duplicate handling:** `assests/image copy 3.png` (SHA-1 identical to `image copy 2.png`) was excluded.
- **Movie Recommendation exclusion:** No assets or previews were created for Movie Recommendation.

---

## 2. Complete Production Asset Inventory (`public/assets/`)

| Exported Path | Format & Mode | Dimensions (px) | Upscale Factor | File Size | Source Sheet & Extraction Method | Intended Section |
|---|---|---|---|---|---|---|
| `character/character.webp` | WebP RGBA | `1218 × 1014` | 3× | `176.2 KB` | `assests/image.png` (`character.png`) — clean alpha crop | Hero portrait |
| `character/halo-circle.webp` | WebP RGBA | `942 × 912` | 3× | `188.8 KB` | `assests/image.png` (`halo_circle.png`) — clean alpha crop | Hero ink halo behind portrait |
| `botanical/cherry-branch-hero.webp` | WebP RGBA | `1569 × 816` | 3× | `320.5 KB` | `assests/image.png` (`cherry_branch_top.png`) — horizontally mirrored to top-left origin, stray mist speck removed | Hero top-left corner |
| `botanical/cherry-branch-about.webp` | WebP RGBA | `795 × 351` | 3× | `95.0 KB` | `assests/image copy.png` (`branch_left.png` outer flowering tip) — white card background removed | About left edge |
| `botanical/petal-1.webp` | WebP RGBA | `174 × 108` | 3× | `7.0 KB` | `assests/image.png` (`petals.png` petal 1) — isolated connected component | Ambient falling petals |
| `botanical/petal-2.webp` | WebP RGBA | `102 × 57` | 3× | `3.3 KB` | `assests/image.png` (`petals.png` petal 2) | Ambient falling petals |
| `botanical/petal-3.webp` | WebP RGBA | `225 × 129` | 3× | `9.8 KB` | `assests/image.png` (`petals.png` petal 4) | Ambient falling petals |
| `botanical/petal-4.webp` | WebP RGBA | `141 × 72` | 3× | `5.1 KB` | `assests/image.png` (`petals.png` petal 5) | Ambient falling petals |
| `botanical/petal-5.webp` | WebP RGBA | `63 × 24` | 3× | `1.4 KB` | `assests/image.png` (`petals.png` petal 6) | Ambient falling petals |
| `botanical/petal-6.webp` | WebP RGBA | `93 × 51` | 3× | `3.2 KB` | `assests/image.png` (`petals.png` petal 7) | Ambient falling petals |
| `decorative/red-sun.webp` | WebP RGBA | `564 × 399` | 3× | `82.3 KB` | `assests/image copy 2.png` (`red_sun.png`) — circular/redness mask removing pinkish box | Hero midground |
| `decorative/moon.webp` | WebP RGBA | `582 × 582` | 3× | `42.9 KB` | `assests/image copy.png` (`moon.png`) — circular edge feathering | Footer nocturnal sky |
| `decorative/brush-wave.webp` | WebP RGBA | `1275 × 255` | 3× | `77.5 KB` | `assests/image.png` (`brush_wave.png`) | Hero / transition accent |
| `decorative/brush-hill.webp` | WebP RGBA | `1278 × 384` | 3× | `135.7 KB` | `assests/image copy 2.png` (`brush_wave.png`) — haze decontaminated | Hero foreground hill under portrait |
| `decorative/ink-stroke.webp` | WebP RGBA | `1533 × 375` | 3× | `135.0 KB` | `assests/image copy 2.png` (`ink_stroke.png`) — strict `y>=831` caption-free crop, haze decontaminated | Footer horizon sweep |
| `decorative/mist-clouds.webp` | WebP RGBA | `1245 × 234` | 3× | `65.1 KB` | `assests/image.png` (`mist_clouds.png`) | Section mist transitions |
| `landscapes/pagoda.webp` | WebP RGBA | `1194 × 471` | 3× | `84.4 KB` | `assests/image.png` (`pagoda.png`) | Hero midground & Footer bottom-right |
| `landscapes/mountains-far.webp` | WebP RGBA | `1149 × 273` | 3× | `79.6 KB` | `assests/image copy 2.png` (`mountains_layer_2.png`) — haze decontaminated | Hero & Projects far parallax |
| `landscapes/mountains-mid.webp` | WebP RGBA | `1935 × 387` | 3× | `153.6 KB` | `assests/image.png` (`mountains_layer_1.png`) | Hero mid-ground mountains |
| `landscapes/mountains-ridge.webp` | WebP RGBA | `1338 × 408` | 3× | `179.8 KB` | `assests/image copy 2.png` (`mountains_layer_1.png`) — haze decontaminated | Hero / Transition foreground ridge |
| `landscapes/waterfall-cliff.webp` | WebP RGBA | `1134 × 618` | 3× | `187.9 KB` | `assests/image.png` (`waterfall_cliff.png`) | Project 01 (Axiom Intelligence) |
| `landscapes/house-lake.webp` | WebP RGBA | `1368 × 594` | 3× | `214.0 KB` | `assests/image.png` (`house_lake.png`) | Project 02 (House Price Prediction) |
| `landscapes/mountain-fuji.webp` | WebP RGBA | `1443 × 414` | 3× | `112.8 KB` | `assests/image.png` (`mountain_peak.png`) | Project 02 backdrop |
| `landscapes/torii.webp` | WebP RGBA | `1101 × 624` | 3× | `270.0 KB` | `assests/image copy 2.png` (`torii.png`, includes sakura tree) — outer glow removed | Project 03 (Placement Status Predictor) |
| `landscapes/moon-scene.webp` | WebP RGBA | `1398 × 423` | 3× | `198.0 KB` | `assests/image copy 2.png` (`moon_scene.png`) — `pagoda.png` caption cleared, haze decontaminated | Footer upper transition |
| `landscapes/footer-ridge.webp` | WebP RGBA | `2400 × 540` | Synthesized | `20.6 KB` | Synthesized wide sumi-e charcoal-to-ink (`#262423` → `#111010`) rolling ridge with feathered brush top | Footer dark base |
| `textures/paper-texture.webp` | WebP RGB | `512 × 512` | Synthesized | `5.3 KB` | Seamless toroidally wrapped multi-octave value noise + fine fibers calibrated to `#F8F1E8` / `#E6D8CC` | Global background tile |

---

## 3. Quality Checks & Remaining Limitations

### 3.1 Verification Performed
- **Transparency & Halo Inspection:** Every exported WebP was composited over `#F8F1E8` and `#111010`. Initial extraction caught `pagoda.png` / `torii.png` caption bleeds, a rectangular haze box on `image copy 2.png` tiles, an off-center circle mask on `red-sun.webp`, a flat-bottomed petal, and a subtle periodic stripe in `paper-texture.webp`. All defects were fixed and re-verified visually.
- **Character Preservation:** Inspected `character/character.webp` at `1218 × 1014`: curly hair, rectangular glasses, subtle thin moustache, kimono folds, and katana hilt match the approved mockup accurately.

### 3.2 Honest Quality Limitations
1. **Native Source Ceiling:** All extracted sprites originate from `1536 × 1024` collage sheets (native tile widths `~300–550 px`). While 3× Lanczos + selective unsharp masking produces clean `1100–1935 px` assets free of pixelation, fine brushwork remains slightly softer than a native 4K illustration export if inspected at 1:1 zoom above `900 px` rendered width.
2. **Dark-Ground Blending for Mist Sprites:** `moon-scene.webp` and `mountains-far.webp` are designed to sit over warm paper (`#F8F1E8`) or transitional mist; in the dark footer, `moon-scene.webp` should sit along the light-to-dark horizon ridge above `footer-ridge.webp` (matching `approved-portfolio.png`), with `decorative/moon.webp` layered behind it if extra lunar glow is needed.
3. **No Project Screenshots:** Per Phase 02 directives, no fake project UI screenshots were generated; the homepage uses the approved sumi-e landscape scenes exclusively.
