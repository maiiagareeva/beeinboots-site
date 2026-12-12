# Design

## Context

See proposal.md (Why) for the motivation. The requirements are in specs/deployment. Changes 01–06 left a finished static Astro site with nothing committed beyond the handoff commit, no git remote, and a Vercel CLI that was logged out.

Before this change, https://maiiagareeva-beeinboots.vercel.app served the owner's previous site. It did not belong to a project of that name. It was an alias on one deployment of a Vercel project called **react-website** (a Vite app linked to the GitHub repo maiiagareeva/react-website), and the same address was also registered as a domain of that project.

## Goals / Non-Goals

**Goals:**
- A public GitHub repo maiiagareeva/beeinboots-site on `main`, with no secrets, build output or full-size photo exports.
- A Vercel project maiiagareeva-beeinboots that builds Astro from that repo, serves https://maiiagareeva-beeinboots.vercel.app and redeploys on every push to `main`.
- Each external step only after the owner's go-ahead in the session.

**Non-Goals:**
- Custom domain. The account holds `maiiagareeva-beeinboots.com`; that is a later change.
- Analytics.

## Decisions

### D1. Owner gates
- Task 1.1: the owner confirmed the DEPLOY §4 checklist: publish as is, with placeholders, both phone numbers, the thrombectomy text and CT figure, and the current cv.pdf.
- The owner approved the push ("yes" to committing everything and pushing the public repo).
- The owner approved the deploy plan: a new project and moving the address to it.

### D2. One commit, then `gh repo create --public --source=. --push`
- Pre-push scan of the 259 files to commit: no token or key patterns, and no `dist`, `node_modules`, `.env*`, `.vercel` or `photo-originals`.
- The repo contains the source, docs, openspec history, public, scripts and the existing handoff README.

### D3. New Vercel project instead of reusing the old one
- The owner first chose "reuse the existing project", thinking it was named maiiagareeva-beeinboots. When it turned out to be react-website (Vite, another repo), the owner chose instead to create a fresh project `maiiagareeva-beeinboots` and move the address.
- `vercel project add` (now `project create`), `vercel link`, then `vercel --prod`. The first production build took about 14 min, mostly for the image variants of the 50 photos.
- Because the name was taken, Vercel gave the first deploy `maiiagareeva-beeinboots-seven.vercel.app`. That address stays as a second address.

### D4. Moving the address
1. `vercel alias rm … --confirm-name` removed the alias from the old deployment; the CLI requires explicit human approval for this, which the owner gave.
2. The address was still a project domain of react-website. Detaching it needed an API DELETE with a skip-confirmation flag, which the agent's permission check refused.
3. The owner then deleted the whole react-website project in the dashboard.
4. `vercel domains add maiiagareeva-beeinboots.vercel.app maiiagareeva-beeinboots` attached the address to the new project as a project domain, so every future production deploy keeps it.

The address was down (404) for the time between steps 1 and 4. The old site's deployment history went with the deleted project.

### D5. Build settings pinned in the repo
- `vercel link` left the project preset as "Other" with output `public`. The CLI deploy auto-detected Astro, but git-triggered builds use project settings.
- `vercel.json` now pins `framework: astro`, `buildCommand: npm run build` and `outputDirectory: dist`.
- `.vercelignore` keeps `photo-originals`, `dist`, `node_modules`, `.astro`, `.env*` and `.DS_Store` out of CLI uploads.
- `vercel link` also wrote `.env.local` (a Vercel OIDC token) and added `.vercel` and `.env*` to `.gitignore`; both are ignored.
- `vercel git connect` linked the project to maiiagareeva/beeinboots-site. The first git-triggered production build (commit c63ce5e) finished Ready in about 12 min.

### D6. `site` unchanged
`astro.config.mjs` already had `site: 'https://maiiagareeva-beeinboots.vercel.app'`, so canonical, OG and sitemap URLs were correct with no edit (task 3.1).

## Results

- Every SPEC §1 route returns 200 on https://maiiagareeva-beeinboots.vercel.app, and so do /cv.pdf, /og.png, /robots.txt and /sitemap-index.xml. /nope returns the 404 page.
- **Lighthouse on the production deployment:** Performance, Accessibility, Best Practices and SEO are all 100 on every route, mobile and desktop. Mobile LCP 1.08–1.48 s (/photos/superior-hiking-trail 1.20 s, which was 2.03 s on the local preview). Desktop LCP 0.30–0.44 s. CLS ≤ 0.002.
- Commits on main: f21087e (site), c63ce5e (deploy settings), 9b3cb01 (tasks).

## Risks / Trade-offs

- **[Build time about 12–14 min]** It grows with every photo. Past ~200 photos, consider an image CDN (SPEC §7) or caching the Astro image cache between builds.
- **[Public placeholders]** Bracketed placeholders are live by the owner's choice. Each push updates the site.
- **[No rollback to the old site]** It was deleted with react-website.
