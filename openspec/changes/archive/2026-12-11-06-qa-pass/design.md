# Design

## Context

See proposal.md (Why) for the motivation. The requirements are in specs/quality. Changes 01–05 built all ten routes. During 05 and after it, the owner made a series of copy and content changes, all recorded in the archived changes. This pass checks the production build (`npm run build` + `astro preview`) against SPEC §7–§8 before the site goes public in change 07.

Starting state:
- `public/favicon.svg` and `favicon.ico` were still Astro's template icons.
- There was no OG image, no robots.txt and no share meta tags.
- Three design greys were slightly under AA contrast.
- The photo layout had no `<main>` landmark.

## Goals / Non-Goals

**Goals:**
- Lighthouse ≥ 95 in all four categories on every route, mobile and desktop; LCP < 2.0 s; CLS < 0.05.
- No broken internal links. Valid HTML. No text that the design, CONTENT.md or a recorded owner change doesn't account for.
- SEO basics from SPEC §8.

**Non-Goals:**
- No new features or visual changes, except the three greys the owner approved.
- No deploy (change 07). Absolute URLs to the Vercel address are expected to fail until then.

## Decisions

### D1. Tooling lives outside the project
- Lighthouse 12, axe-core, linkinator, html-validate and playwright-core run from the session scratchpad against the system Chrome.
- Nothing was added to package.json. The checks are repeatable with `npx` against `npm run preview`.

### D2. Metadata in one component
- `src/components/SeoHead.astro`, used by both layouts, holds:
  - title, description and canonical;
  - favicons: `favicon.ico` (16/32/48), `favicon-32.png`, `apple-touch-icon.png` (180);
  - `site.webmanifest`, which carries `icon-512.png`;
  - Open Graph and Twitter card tags, pointing at `public/og.png`.
- All icons are made from `logo-1000.jpg`.
- `og.png` is 1200×630: `logo-full-2000.png` at 630 px on `#902A2C`, with "Maiia / Gareeva" in Geist 500, white, 76 px. It was rendered once in headless Chrome from a small HTML file and committed as a static file.
- `public/robots.txt` allows all and points at `sitemap-index.xml`. The sitemap integration lists the 10 routes and leaves out the 404.
- Titles already followed the §8 pattern.

### D3. Fonts are not inlined into CSS
- Vite inlined the small Geist subset files (Latin-ext, Vietnamese…) into the render-blocking stylesheet as base64: 54 KB raw, 34 KB gzipped.
- `astro.config.mjs` now sets `vite.build.assetsInlineLimit` to return `false` for `.woff`/`.woff2`.
- The CSS is now 11 KB raw, 2 KB gzipped. Mobile LCP improved by 0.1–0.4 s on most routes.

### D4. AA contrast (owner decision)
The owner approved the nearest passing shade for each failing grey:

| Where | Design | Now | Contrast |
|---|---|---|---|
| Research light `--faint` on `#fff` | `#777777` | `#767676` | 4.48 → 4.54 |
| Photo room `--photo-faint` and literal greys on `#F4F4F2` (header "photographs", card meta, breadcrumb, "Next series") | `#777777` | `#6F6F6F` | 4.07 → 4.56 |
| Dark-theme `--hdr-muted` on `#000` | `#6E6E6A` | `#757571` | 4.10 → 4.54 |

Each changed value carries a comment naming the design value.

### D5. Landmarks and validity, without visual change
- `PhotoLayout` wraps the page content in `<main>`.
- `Breadcrumb` renders `<nav aria-label="Breadcrumb">`, still `display: block`.
- Both header navs are `aria-label="Main"`.
- The lightbox's `<img>` is created by its script on load, so the markup never has an `<img>` without `src`. Its styles became `.lb figure :global(img)` to match.
- The home facts table has an explicit `<tbody>`, which browsers already inserted.
- Remaining html-validate notes are recommendations, kept as designed:
  - `tel-non-breaking` (phone numbers), left for the owner;
  - `no-inline-style` (per-series cover colour and position from content).

### D6. Responsive layout (owner change, 2026-12-12)
The owner reported overlapping text on phones. This intentionally departs from the `-mobile.png` screenshots, which show the same faults (toggle past the edge, squeezed columns, oversized titles).
- **Research header:** up to 640 px the theme toggle is pinned to the logo row and the links wrap below; up to 480 px "/ Maiia Gareeva" sits under "beeinboots".
- **Stacked to one column:** /research rows (up to 700 px), home Interests (640 px), CV date and entry (600 px).
- **Fluid type, design size as the maximum:** photo intro h1 (64), series h1 (72), About h1 (56), project h1 (38), stats (30), hero title on phones, next-series title.
- **About subtitle:** `height: 44px` became `min-height`, so longer text pushes the paragraph down. On desktop this adds 16 px below the two-line sentence.
- Phone numbers no longer break across lines on / and /cv.
- **Verified:** 0 overflow or overlap on 11 routes at 11 widths in three engines. At 1024 and 1440 px, pages are visually unchanged except /about at 1440 px.

## Results

- **Lighthouse (final):** Accessibility, Best Practices and SEO are 100 on every route, mobile and desktop. Performance is 99–100. CLS ≤ 0.002.
  - Mobile LCP is 1.21–1.96 s, except /photos/superior-hiking-trail at 2.03 s. Its LCP element is the title text, waiting for Geist under Lighthouse's simulated slow 4G with an uncompressed local server.
  - Desktop LCP is 0.31–0.77 s.
- **axe:** 0 violations on every route; light and dark for the research room.
- **Keyboard:** every Tab stop shows the focus outline on all pages.
- **Links:** 784 checked, 0 broken internal. The only failures are canonical/OG URLs on the not-yet-deployed Vercel domain. All 17 external links work.
- **Copy:** no TODO/lorem. Every visible fragment traces to the design, CONTENT.md, the series files or a recorded owner change.

## Risks / Trade-offs

- **[LCP 2.03 s on one route (simulated)]** It should pass on Vercel with brotli and edge caching. Re-measure on the preview URL in change 07. If it still misses, stop preloading Geist 600, which isn't used above the fold there.
- **[og.png is a static render]** If the name or logo changes, re-render it.
- **[Placeholders still public]** Several bracketed placeholders remain. See the DEPLOY checklist in change 07.
