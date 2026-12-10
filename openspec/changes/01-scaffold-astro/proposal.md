## Why
There is no codebase yet. Every later change needs an Astro project with the design tokens, the Geist font and the owner's assets in place.

## What Changes
- Create an Astro project (minimal template, TypeScript strict) in the repository root, beside `docs/` and `openspec/`.
- Add `@fontsource/geist` and `@astrojs/sitemap`.
- Copy `docs/assets/{brand,portraits,research,photos}` to `src/assets/`, and `docs/assets/cv/maiia-gareeva-cv.pdf` to `public/cv.pdf`.
- Add `src/styles/tokens.css` (docs/SPEC.md §2.2 light and dark tokens, §2.4 photo tokens) and `src/styles/base.css` (§2.3 link rules, focus-visible, minimal reset).
- Add `.gitignore` entries (node_modules, dist, .astro, .vercel, .env*, .DS_Store).

## Out of scope
Pages, layouts, the theme toggle and the lightbox (later changes).

## Impact
New files only. `npm run dev` serves on :4321.
