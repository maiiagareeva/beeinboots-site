## 1. Before
- [x] 1.1 Confirm with the owner the checklist in docs/DEPLOY.md §4 (placeholders, PI approval, phone numbers, CV version)

## 2. GitHub (after the owner says "push")
- [x] 2.1 Check .gitignore and that no secrets are tracked
- [x] 2.2 gh repo create maiiagareeva/beeinboots-site --public --source=. --remote=origin --push

## 3. Vercel (after the owner says "deploy")
- [x] 3.1 Set site in astro.config.mjs; commit and push
- [x] 3.2 npx vercel link --project maiiagareeva-beeinboots, then npx vercel --prod (or import in the dashboard)
- [x] 3.3 Open every route on production; Lighthouse on production

## 4. Report
- [x] 4.1 Give the owner the repo URL and production URL, then stop
