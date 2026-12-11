# Design

## Context

See proposal.md (Why) for motivation and specs/project-setup/spec.md for the requirements. This document records how the scaffold was built and the design facts later changes (02–07) rely on.

The repo held only the design handoff: `docs/` (design reference, static previews, SPEC, CONTENT, OPEN_ITEMS, DEPLOY, assets), `openspec/`, `CLAUDE.md`, `README.md`, `setup.sh`. The design is final. In order of authority, the sources of truth are `docs/design-reference/*.dc.html`, then `docs/static-preview/*.html`, then the screenshots, then `docs/SPEC.md`.

The site has two "rooms" in one Astro project:
- **Research room**: `/`, `/research`, `/research/thrombectomy`, `/research/gophereye`, `/cv`, `404`. This room has an arXiv-like look, a black header, a light/dark toggle and blue links.
- **Photo room**: `/photos`, `/photos/[series]`, `/photos/found`, `/about`. This room has a quiet `#F4F4F2` background, black links and no theme toggle.

Project rule: prefer the simplest Astro-native solution, with no UI framework and no CSS framework.

## Goals / Non-Goals

**Goals:**
- A static Astro build that later changes can add pages to without revisiting setup.
- One global stylesheet entry (`src/styles/base.css`) that carries the font, the tokens, the reset, the link rules for both rooms and focus styles.
- Design tokens named so that each `{{token}}` in the `.dc.html` files maps 1:1 to a CSS custom property.
- The owner's assets in place under the names and paths SPEC §6 uses.

**Non-Goals:**
- No layouts, header, footer, theme toggle script, lightbox or real pages (changes 02–05). `src/pages/index.astro` is the template placeholder and only imports `base.css`.
- No image optimisation wiring yet. The assets just sit in `src/assets/`; `<Picture>` usage comes in change 04.
- No favicon or OG generation from the logo (change 06). The Astro template favicons remain for now.
- No `robots.txt` (change 06).

## Decisions

### D1. Scaffold via `create astro` in a scratch dir, then copy in
`npm create astro` refuses or risks clobbering a non-empty directory. Instead, the minimal template was generated in a temporary directory, and only `src/`, `public/`, `.vscode/`, `tsconfig.json`, `astro.config.mjs` and `package.json` were copied in. The package was renamed `beeinboots-site`. The template's `README.md`, `AGENTS.md` and `.gitignore` were not copied, so the owner's files stay untouched; the template's log ignore line was merged into the existing `.gitignore`.
- *Alternative:* hand-writing the config files. Rejected because the official template stays in sync with the current Astro major.

### D2. Astro 7, static output, TypeScript strict
`astro@^7`, `output: 'static'`, and `tsconfig` extends `astro/tsconfigs/strict`. A `check` script (`astro check`) is backed by the dev dependencies `@astrojs/check` and `typescript`, which the spec's `check` script requires.
- Astro 7's `astro dev` runs as a background daemon. Stop it with `npx astro dev stop`.

### D3. Sitemap and `site`
`@astrojs/sitemap` is registered in `astro.config.mjs` with `site: 'https://maiiagareeva-beeinboots.vercel.app'` as a placeholder until the final domain is confirmed (DEPLOY.md). A build emits `sitemap-index.xml` and `sitemap-0.xml`.

### D4. Geist is self-hosted through `@fontsource/geist`, weights 300–700
SPEC §2.1 prefers self-hosting: there is no third-party request and less layout shift. The weight files 300, 400, 500, 600 and 700 are imported at the top of `base.css`. The design files load 400–700 from Google Fonts; 300 is included because the spec asks for 300–700. All unicode subsets ship, including Cyrillic, which the home logo note needs ("Майя → Пчёлка Майя").
- The font stack is `'Geist', Helvetica, Arial, sans-serif` on `body`, exactly as in the design files. Form controls get `font: inherit` so buttons and inputs (the theme toggle, the Find form) never fall back to system fonts. Nothing declares serif or monospace.
- *Alternative:* the Google Fonts `<link>` used by the design files. Rejected per SPEC §2.1.

### D5. Token naming and theme selector
`src/styles/tokens.css` defines the research tokens on `:root` (light) and overrides them on `:root[data-theme='dark']`. Light is the default without any attribute, so the page is correct even before the no-flash script runs.

| design token | CSS variable | light | dark |
|---|---|---|---|
| `{{bg}}` | `--bg` | #FFFFFF | #121212 |
| `{{fg}}` | `--fg` | #111111 | #ECECEA |
| `{{muted}}` | `--muted` | #444444 | #B8B8B4 |
| `{{faint}}` | `--faint` | #777777 | #8C8C88 |
| `{{rule}}` | `--rule` | #E2E2E2 | #2C2C2C |
| `{{strong}}` | `--strong` | #111111 | #ECECEA |
| `{{hdrBg}}` | `--hdr-bg` | #111111 | #000000 |
| `{{hdrFg}}` | `--hdr-fg` | #FFFFFF | #ECECEA |
| `{{hdrMuted}}` | `--hdr-muted` | #9A9A9A | #6E6E6A |
| `{{link}}` | `--link` | #1A4FBF | #8AB4F8 |
| `{{linkLine}}` | `--link-line` | transparent | transparent |
| `{{accent}}` | `--accent` | = `--strong` | = `--strong` |
| `{{badgeFg}}` | `--badge-fg` | = `--bg` | = `--bg` |

- Theme values are `'light'` and `'dark'`, following SPEC §4.1 (`localStorage['bib-theme']`). The design tool's internal name for light is `white`, and its `paper`, `light gray` and `night` variants are **not** shipped.
- The photo room tokens use their own prefixed names so they cannot collide with the research tokens: `--photo-bg #F4F4F2`, `--photo-fg #111111`, `--photo-secondary #555555`, `--photo-faint #777777`, `--photo-rule #CFCFCF`, and `--photo-placeholder-dark #4E4E4E` / `--photo-placeholder-light #A9A9A9` for the ends of the placeholder grey range.
- *Alternative:* the camelCase names from the design (`--hdrBg`). Rejected for CSS convention; the mapping table above keeps the translation mechanical.

### D6. Link rules per room, switched by `data-room` on `<body>`
The two rooms use different global `a` rules in their design files:
- Research (01–05, 10): `a{color:var(--link,inherit);text-decoration:underline;text-decoration-color:var(--linkLine,currentColor);text-underline-offset:2px}` and `a:hover{text-decoration-color:currentColor;text-decoration-thickness:2px}`. SPEC §2.3 adds `header a{color:var(--hdr-fg)}`.
- Photo (06–09): `a{color:inherit;text-decoration:none}`. The underlines that appear in the photo pages come from inline styles.

`base.css` uses the research rule as the default and overrides it with `body[data-room='photo'] a { color: inherit; text-decoration: none; }`. The photo layout (change 05) **must** set `data-room="photo"` on `<body>`. The override's specificity (0,1,2) beats `header a` (0,0,2), so photo header links stay black.
- *Alternative:* two separate stylesheets, one per layout. Rejected because the shared font, reset and focus rules would be duplicated, and one attribute is simpler.

### D7. Focus and reset
`:focus-visible { outline: 2px solid currentColor; outline-offset: 2px }` (SPEC §2.3). The reset is minimal: `box-sizing: border-box`, `body { margin: 0 }` (as in the design files), `img { max-width: 100% }` and text-size-adjust. There is nothing else, because every other size, margin and colour is inline in the design files and gets copied verbatim into components.

### D8. Assets
`docs/assets/{brand,portraits,research,photos}` are copied unchanged to `src/assets/`, so `astro:assets` can optimise them later (AVIF/WebP, widths 480/960/1440/2000, SPEC §7). The CV goes to `public/cv.pdf` and is served as-is. `docs/assets` stays the owner's original copy. The blob-id → file mapping is in SPEC §6.

## Design facts later changes depend on

These come from SPEC and the design files. They are collected here so the scaffold's choices can be checked against them.
- **Typography:** the research base is `15px / 1.6`. Every heading size, weight and letter-spacing is inline in the `.dc.html` files (e.g. the home h1 is 44px/1.05/600/-0.03em).
- **Research header:** `--hdr-bg` bar, inner max-width 1180px, padding `10px 24px`, 4px bottom border `--accent`; 32px round logo (`logo-300.jpg`). The nav is Research · CV · Photographs · About · Contact. The theme pill toggle labels the mode you switch *to*. The nav wraps on mobile and there is no hamburger.
- **Theme behaviour:** the default is light and the user's prefers-color-scheme setting is ignored. The theme persists in `localStorage['bib-theme']`, and an inline blocking `<head>` script sets `data-theme` before paint, with localStorage access wrapped in try/catch.
- **Photo header:** padding `22px 32px`. The nav is Series · Did I photograph you? · About.
- **Lightbox:** overlay `rgba(0,0,0,.88)` (research) or `.9` (photo), z-index 60. The image is capped at 92vw × 84vh. The caption is 13px `#D0D0D0`, followed by "Click anywhere to close." in `#9A9A9A`. It closes on click or Esc, returns focus to the trigger and locks scroll. Captions come from the `z(...)` calls in the design scripts.
- **Photo hero:** aspect 2/1, min-height 280px, `object-position: 50% 100%`, and 32px side margins at every width.
- **Series cards:** 4/5 aspect. Rainy `50% 0%`, Jake Cook's `50% 86%`.
- **Two-column home:** main `flex: 999 1 600px`, sidebar ≈280px, gap 40px.

## Risks / Trade-offs

- **[Node version]** The Astro 7 template declares `engines.node >= 22.23.4`, while the project config says "Node 20+". Local Node is v26, so this works; Vercel must also use Node ≥ 22. → Mitigation: set the Node version in Vercel project settings in change 07, or align the docs.
- **[Font payload]** Shipping all Geist subsets × 5 weights produces about 40 font files in `dist/_astro`. Browsers download only the subsets and weights a page uses (`unicode-range`), so the real cost is small. → If change 06 Lighthouse flags it, import only the latin and cyrillic subsets.
- **[`header a` rule scope]** The rule colours *every* `<header>` link with `--hdr-fg`. A `<header>` inside page content (e.g. an `<article>` header) in the research room would get white links. → Use `<header>` only for the site header, or scope the rule to the site-header class when the layout lands (change 02).
- **[Global `--link` on `:root`]** The research link colour is defined at the root, so any photo page without `data-room="photo"` would show blue links. → This is enforced by D6. Change 05 must set the attribute.
- **[Placeholder site URL]** Sitemap URLs use the placeholder domain. → Update `site` once the domain is final (change 07).

## Migration Plan

Only new files are added (plus one appended `.gitignore` line). Rollback is deleting the generated files. No deploy in this change.
