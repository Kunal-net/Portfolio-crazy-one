# Phase 02 — Design System Specification

> **Phase 02 Deliverable** | Token Source: `src/styles/tokens.css` & `src/app/globals.css` | Visual Benchmark: `refrences/approved-portfolio.png`

---

## 1. Colour Palette Tokens

Verified by direct pixel sampling against `refrences/approved-portfolio.png` and `docs/design.md`:

| CSS Custom Property | Tailwind Utility | Hex Value | Role & Usage Rules |
|---|---|---|---|
| `--color-washi` | `bg-washi`, `text-washi` | `#F8F1E8` | Global warm paper canvas; text color on dark `#111010` footer |
| `--color-parchment` | `bg-parchment`, `text-parchment` | `#E6D8CC` | Secondary warm tonal surface & mist transition shading |
| `--color-charcoal` | `text-charcoal`, `bg-charcoal` | `#2B2B2B` | Primary display/body text and ink-wash illustration tone |
| `--color-ink-black` | `bg-ink-black`, `text-ink-black` | `#111010` | Deep ink hills, dark footer ground, primary dark CTA button fill |
| `--color-sakura-red` | `text-sakura-red`, `bg-sakura-red` | `#D56B6B` | **Accent only:** headline/title periods (`.`), active nav underline, Japanese eyebrow rules (`sakura-rule`), red sun & blossoms. Never use for long body copy. |
| `--color-muted-grey` | `text-muted-grey` | `#77716B` | Secondary captions, metadata labels, and hairline tag borders (`rgba(119, 113, 107, 0.35)`) |

**Contrast Verification:**
- Charcoal `#2B2B2B` on Warm Paper `#F8F1E8`: **~12.4:1** (passes WCAG AAA).
- Warm Paper `#F8F1E8` on Ink Black `#111010`: **~17.3:1** (passes WCAG AAA).

---

## 2. Typography Foundation

Configured via `next/font/google` in `src/app/layout.tsx` with `display: "swap"` to prevent layout shift (`CLS = 0`):

| Role | Font Family | Weights / Styles | CSS Variable | Usage |
|---|---|---|---|---|
| **Display & Headings** | `Playfair Display` | 400, 500, 600, 700 (Normal & Italic) | `--font-playfair` (`font-display`) | `KUNAL.`, `About`, `Selected Projects.`, project numerals & titles, footer headline |
| **Editorial Body & Italic** | `Newsreader` | 400, 500 (Normal & Italic) | `--font-newsreader` (`font-serif`) | Hero italic subheadline, About bio, project 1-line italic descriptions |
| **Micro-UI & Pills** | `Inter` | 400, 500 | `--font-inter` (`font-sans`) | Technology pills (`FastAPI`, `React`, etc.), tiny metadata labels |
| **Japanese Labels** | `Noto Serif JP` | 400, 500 | `--font-noto-serif-jp` (`font-jp`) | Decorative section eyebrows (`機械学習`, `プロジェクト`, `つながる`) |

### Fluid Type Scale (`src/styles/tokens.css`)
- `--text-hero-display`: `clamp(3.75rem, 8.2vw, 7.25rem)` · line-height `0.96` · tracking `-0.02em`
- `--text-section-title`: `clamp(2.35rem, 4.4vw, 3.85rem)` · line-height `1.08`
- `--text-project-numeral`: `clamp(2.5rem, 4.2vw, 3.75rem)`
- `--text-project-title`: `clamp(1.55rem, 2.5vw, 2.2rem)`
- `--text-footer-headline`: `clamp(2rem, 4.2vw, 3.5rem)`
- `--text-subheadline`: `clamp(1.05rem, 1.5vw, 1.35rem)`
- `--text-body`: `clamp(0.95rem, 1.05vw, 1.0625rem)` · line-height `1.62`

---

## 3. Spacing, Containers & Z-Index Architecture

- **Max Container Width:** `--container-max: 1360px` with fluid horizontal padding `--gutter-x: clamp(1.5rem, 5vw, 5.5rem)`.
- **Editorial Measure:** `--prose-measure: 36rem`.
- **Vertical Rhythm:** `--space-section-y: clamp(4.5rem, 9vw, 8.5rem)` and `--space-project-gap: clamp(5rem, 10vw, 9.5rem)` to enforce the open, uncluttered proportions of `approved-portfolio.png`.
- **Z-Index Layers:**
  - `0` Base → `1` Paper Texture → `10` Far Mountains → `20` Midground Art (Sun/Pagoda) → `25` Ink Halo → `30` Character → `35` Foreground Ink Hills & Branches → `40` Editorial Typography & Links → `45` Canvas Petals → `50` Navigation.

---

## 4. Layout & Responsive Rules

- **No Card Grids or SaaS Boxes:** Projects sit directly on textured paper next to borderless sumi-e scenes. Only `TechPill` uses a subtle `1px` hairline border (`--border-hairline`) and `Explore Projects` uses a solid `#111010`/`#2B2B2B` rounded rectangle (`--radius-cta: 0.5rem`).
- **Breakpoints (`docs/responsive.md`):**
  - Desktop (`>= 1024px`, tested at `1440px` and `1280px`): Full asymmetric 2-column compositions and alternating left/right project rows.
  - Tablet (`768px–1023px`, tested at `1024px` and `768px`): Scaled display typography (`clamp()`), tighter scene overlaps, reduced parallax amplitude (Phase 04).
  - Mobile (`< 768px`, tested at `390px` and `375px`): Stacked vertical layout keeping character prominent, compact mobile nav, `overflow-x: clip` preventing horizontal scroll.
- **Reduced Motion:** `globals.css` includes global `@media (prefers-reduced-motion: reduce)` fallbacks.
