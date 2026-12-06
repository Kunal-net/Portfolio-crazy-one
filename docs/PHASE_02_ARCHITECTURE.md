# Phase 02 — Application Architecture

> **Phase 02 Deliverable** | Aligned with `research/TECHNICAL_PLAN.md` and `docs/architecture.md`

---

## 1. Technology Stack & Dependency Decisions

| Dependency | Version | Purpose | Justification |
|---|---|---|---|
| `next` | `^16.5.0` | App Router framework, SSG, `next/font`, SEO metadata | Node `v24.20.0` verified; supports zero-CLS fonts and Vercel deployment |
| `react` / `react-dom` | `^19.3.1` | UI component library | Standard Next.js 16 runtime |
| `typescript` | `^6.0.3` | Strict type safety | `strict: true` configured in `tsconfig.json` |
| `tailwindcss` + `@tailwindcss/postcss` | `^4.3.5` | Tailwind CSS v4 styling | `@theme inline` connects CSS custom properties directly to utility classes |
| `lucide-react` | `^1.88.0` | Minimal line icons (`Mail`, `GraduationCap`, `MapPin`, `ArrowUpRight`) | Lightweight tree-shakeable icons; custom SVGs used for GitHub & LinkedIn brand marks |
| `eslint` / `eslint-config-next` | `^9.39.5` / `^16.5.0` | Code quality & Next.js lint rules | Zero-error lint verification |

**Explicitly Excluded in Phase 02:**
- `gsap`, `lenis`, `@gsap/react` — Reserved for **Phase 04**.
- `framer-motion`, `three`, `lottie-react` — Excluded to avoid overlapping animation runtimes and unnecessary bundle weight.

---

## 2. Directory Structure

```text
Portfolio/
├── assests/                        # Original collage sheets (UNTOUCHED)
├── docs/                           # Project & Phase 02 documentation
├── refrences/                      # Approved mockup & D.A.D. motion video (UNTOUCHED)
├── research/                       # Phase 01 research & audit reports
├── public/
│   └── assets/                     # 27 extracted, cleaned, upscaled WebP assets
│       ├── botanical/              # cherry-branch-hero, cherry-branch-about, petal-1..6
│       ├── character/              # character, halo-circle
│       ├── decorative/             # red-sun, moon, brush-wave, brush-hill, ink-stroke, mist-clouds
│       ├── landscapes/             # pagoda, mountains-far/mid/ridge, waterfall-cliff, house-lake, mountain-fuji, torii, moon-scene, footer-ridge
│       └── textures/               # paper-texture
└── src/
    ├── app/
    │   ├── globals.css             # Tailwind v4 @theme + base washi surface + reduced-motion rule
    │   ├── layout.tsx              # Font loading (Playfair, Newsreader, Inter, Noto Serif JP) + SEO metadata
    │   └── page.tsx                # Phase 02 Foundation Verification View (Phase 03 sections deferred)
    ├── components/
    │   └── foundation/             # Reusable editorial primitives (SectionContainer, EditorialEyebrow, TechPill, BrandSocialIcon)
    ├── data/
    │   ├── assets.ts               # Typed asset manifest with exact dimensions & alt text
    │   ├── projects.ts             # Single source of truth for the 3 approved GitHub projects
    │   └── site.ts                 # Identity, navigation, approved About copy, and contact links
    └── styles/
        └── tokens.css              # Design system CSS variables (palette, typography, spacing, z-index)
```

---

## 3. Data Architecture & Strict Content Boundaries

### 3.1 `src/data/site.ts`
- Holds `SITE_IDENTITY`, `NAV_ITEMS` (`Home`, `Projects`, `About`, `Contact`), and `SOCIAL_LINKS` (`GitHub`, `LinkedIn`, `Email`) with verified destinations:
  - GitHub: `https://github.com/Kunal-net`
  - LinkedIn: `https://www.linkedin.com/in/kunal-suryavanshi-7256533ba`
  - Email: `mailto:bhawikakunal@gmail.com`
- Preserves the exact About bio, degree (`B.Tech in CS & AI · Newton School of Technology`), and location (`Bengaluru, India`) from `refrences/approved-portfolio.png`.

### 3.2 `src/data/projects.ts`
- Enforces `PROJECTS: readonly ProjectEntry[]` containing **strictly the three approved projects**:
  1. `01` **Axiom Intelligence** (`https://github.com/Kunal-net/Axiom`) — explicitly attributes Kunal's **Frontend development** role within the 3-member team.
  2. `02` **House Price Prediction** (`https://github.com/Kunal-net/House-price-prediction-project`) — ML regression notebook (`4,600` records, `LinearRegression`, `R² = 0.632`), no fake deployment claims.
  3. `03` **Placement Status Predictor** (`https://github.com/Kunal-net/Placement-status-predictor`) — multi-model classification notebook (`10,000` Kaggle student records, 5 classifiers).
- All links set `openInNewTab: true`; **no** project detail routes or Movie Recommendation references exist.
