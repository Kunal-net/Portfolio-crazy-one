# Deployment Guide — Vercel Production Setup

> **Ready for Deployment** | Framework: Next.js `16.5.0` (App Router) | Node runtime: `>= 18.18` (20.x / 22.x recommended)

---

## 1. Pre-Deployment Verification Commands

Before deploying any commit, run these three commands in `/Users/kunalsuryanshi/Documents/Portfolio`:

```bash
npm run typecheck
npm run lint
npm run build
```

All three must exit with status `0`. Static build routes emitted cleanly:
- `/` (Static prerendered portfolio)
- `/_not-found`
- `/icon.svg`
- `/robots.txt`

---

## 2. Environment Variables

No secrets or API keys are required to build or run the portfolio.

One **optional** public variable is supported once your production domain is finalized (documented in `.env.example`):

| Variable | Required? | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Optional (set after domain approval) | Enables `metadataBase`, `<link rel="canonical">`, full Open Graph image resolution, and `sitemap` reference inside `/robots.txt`. Example once ready: `https://your-confirmed-domain.com` |

*Do not set placeholder URLs before deploying; without `NEXT_PUBLIC_SITE_URL`, the site still builds cleanly with relative `/og-image.png` and `/` routes.*

---

## 3. Deploying to Vercel (Git Integration — Recommended)

1. Push your approved branch to GitHub (`https://github.com/Kunal-net/Portfolio-crazy-one`).
2. In the [Vercel Dashboard](https://vercel.com), click **Add New → Project** and import the repository.
3. Keep default Next.js build settings:
   - **Framework Preset:** `Next.js`
   - **Build Command:** `npm run build`
   - **Output Directory:** `.next` (default)
   - **Install Command:** `npm install`
4. Click **Deploy** to generate an initial preview deployment (`*.vercel.app`).
5. Once your final production URL or custom domain is confirmed:
   - Add `NEXT_PUBLIC_SITE_URL` in **Project Settings → Environment Variables** (`Production`).
   - Trigger one redeploy so `<link rel="canonical">` and Open Graph URLs resolve to the confirmed origin.

---

## 4. Alternative: Vercel CLI Preview Deployment

If deploying manually after approval:

```bash
npm i -g vercel
vercel            # Preview deployment only (no production alias)
# After preview sign-off:
vercel --prod
```

---

## 5. Post-Deploy Smoke Checklist

1. Verify `200 OK` on `/`, `/og-image.png`, `/icon.svg`, and `/robots.txt`.
2. Confirm both document-space drifting clouds and falling sakura petals animate continuously across Hero, About, Projects `01`–`03`, and Footer on desktop (`1440px`) and mobile (`390px`).
3. Verify external links (`Axiom` GitHub repo, both Kaggle notebooks, GitHub profile, LinkedIn, Email) open as expected.
4. Check a preview card via Open Graph / LinkedIn / X validators once `NEXT_PUBLIC_SITE_URL` is configured.
