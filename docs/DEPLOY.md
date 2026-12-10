# DEPLOY: localhost → GitHub → public

## 0. Localhost
```bash
npm install
npm run dev            # http://localhost:4321
npm run build && npm run preview   # production build check
```

## 1. GitHub
Prerequisites: `brew install gh`, then `gh auth login` (choose GitHub.com, HTTPS, browser).
```bash
git init -b main
git add .
git commit -m "BeeInBoots site: initial build from design handoff"
gh repo create maiiagareeva/beeinboots-site --public --source=. --remote=origin --push
```
- Check that `.gitignore` excludes `node_modules/`, `dist/`, `.astro/`, `.vercel/`, `.env*` and `.DS_Store`.
- Large photos: in v1 the optimised originals (≤ ~1 MB each) are fine in git. When you add many full-resolution files, move them to Cloudinary or R2 instead of git (see SPEC §7). Do not use Git LFS on Vercel's free tier.

## 2. Vercel (public site)
Option A, the dashboard (easiest):
1. Go to vercel.com, then Add New, then Project, and import `maiiagareeva/beeinboots-site`.
2. The framework preset is **Astro** (auto-detected). Build: `npm run build`. Output: `dist`.
3. Set the project name to `maiiagareeva-beeinboots`, then Deploy. The site goes live at `https://maiiagareeva-beeinboots.vercel.app`.

Option B, the CLI from the agent:
```bash
npx vercel login
npx vercel link --project maiiagareeva-beeinboots
npx vercel --prod
```
After linking, every push to `main` redeploys automatically, and pull requests get preview URLs.

In `astro.config.mjs`, set `site: 'https://maiiagareeva-beeinboots.vercel.app'` so the sitemap and OG URLs are correct.

## 3. Custom domain (optional, later)
Buy a domain (for example `beeinboots.com` or `maiiagareeva.com`). In Vercel, go to Project, then Settings, then Domains, and add it. Then set the DNS records Vercel shows (an A record for the apex, a CNAME for www). HTTPS is automatic. Update `site` in `astro.config.mjs` and the URL on the CV.

## 4. Checklist before the first public deploy
- [ ] The OPEN_ITEMS placeholders are filled or hidden
- [ ] The PI has approved the public thrombectomy text and the CT figure (paper under review); the TopBrain licence allows the figure
- [ ] Both phone numbers are confirmed for public display
- [ ] The CV PDF is the latest version
- [ ] Lighthouse ≥ 95 on production
