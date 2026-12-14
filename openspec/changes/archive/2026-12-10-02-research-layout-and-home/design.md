# Design

## Context

See proposal.md (Why) for motivation. Requirements are in specs/research-layout, specs/theme and specs/home-page. This change builds on the scaffold from change 01. That change added `src/styles/tokens.css` and `src/styles/base.css`: research tokens on `:root` and `:root[data-theme='dark']`, link rules keyed to `--link` / `--link-line`, and Geist from @fontsource.

The page source is `docs/design-reference/01-home.dc.html`. `10-home-dark-reference.dc.html` differs only in its default mode and in two pieces of copy (sidebar "Street photography and people I meet." and the logo caption). It is a visual reference for dark mode only; all copy comes from `01-home`.

## Goals / Non-Goals

**Goals:**
- One research layout that every research page in change 03 can reuse unchanged: head, header, footer and theme.
- A theme that is light by default, persists, and never flashes the wrong colours or the wrong toggle label.
- A home page that reproduces `01-home.dc.html` value for value.

**Non-Goals:**
- Lightbox for the portrait and the logo note (change 04). The trigger `<button>`s are already in place with `cursor: zoom-in` and their design `aria-label`s, but they have no handler yet.
- Image optimisation (change 04). Images are imported from `src/assets` and rendered as plain `<img src={x.src}>` with intrinsic width/height.
- Favicon/OG from the logo and the per-page titles of other pages (changes 03, 06).

## Decisions

### D1. File structure
- `src/layouts/ResearchLayout.astro`: props `title`, `description`. It renders `<html lang="en" data-theme="light">`, the meta tags (charset, viewport, description, canonical from `site`), the inline theme script, and `.page` (the design's outer wrapper div: `--bg`/`--fg`, `min-height: 100vh`, `15px/1.6`) around `<Header/>`, `<slot/>`, `<Footer/>`. `body` also gets `background: var(--bg)`, so overscroll areas match the theme. The design file hard-codes `#FFFFFF` on body, which would show white edges in dark mode.
- `src/components/research/Header.astro`, `Footer.astro`, `ThemeToggle.astro`.
- `src/pages/index.astro`: the home page.
- *Alternative:* a single layout file with the header and footer inline. Rejected: the toggle has its own script and state CSS, and pages in change 03 need the same header.

### D2. Inline styles become scoped CSS, value for value
Each inline `style` from the design becomes a class in the component's scoped `<style>`, with `{{token}}` → `var(--token)`. The repeated `font-family: 'Geist', …` declarations are dropped, because the body already sets that exact stack. The four section headings share `.sec` (24px/600/-0.02em) and keep their individual margins: `.s01` 44/12, `.s02`/`.s03` 40/12, `.s04` 40/6, `.s05` 48/10. The section numbers use `.num` (15px/500, `--faint`, margin-right 12px).
- *Alternative:* keep inline styles with CSS variables. Rejected by task 2.1, and scoped CSS is easier to maintain.

### D3. Theme without flash
- **Head script** (`is:inline`, blocking, before any CSS paint): it reads `localStorage['bib-theme']` inside try/catch and sets `document.documentElement.dataset.theme` to `'dark'` only if the stored value is exactly `'dark'`. Anything else, including missing values, errors and unexpected values, gives `'light'`. The script never reads `prefers-color-scheme` (SPEC §4.1). The server-rendered `<html data-theme="light">` means the page is correct even with JS off.
- **Toggle label without flash:** the button renders both `<span class="to-dark">Dark</span>` and `<span class="to-light">Light</span>`, and CSS keyed on `[data-theme='dark']` shows the right one. The label is therefore correct from the first frame, with no JS needed to set it. `aria-label="Switch between light and dark mode"` matches the design.
- **Toggle script** (bundled module): it flips `data-theme` and writes localStorage inside try/catch. If storage throws (private mode), the switch still applies to the current page.
- *Alternative:* set the label text from JS after load. Rejected because it would flash "Dark" on dark pages.

### D4. Link variables in the header
The design sets `--link: {{hdrFg}}; --linkLine: transparent` on `<header>`. In this codebase those are `--link: var(--hdr-fg); --link-line: transparent`, because base.css reads `--link-line` (change 01 D5/D6).

### D5. Link targets (design → route, per SPEC §1)
- Logo → `/` (SPEC §3.1). The design has `#top`.
- The nav goes to `/research`, `/cv`, `/photos`, `/about` and `/#contact`.
- `[project]` → `/research/thrombectomy`. Both "Photographs" links → `/photos`. Contact `cv` → `/cv`.
- Access "cv.pdf" → `/cv`: the design links it to `CV.dc.html`, and the mapping says that is `/cv`. **This needs confirming** (see Open Questions).
- The citation author links `#a` and `[poster]`/`[dataset]` `#p2` are kept verbatim; the real URLs are open items.

### D6. Copy details
- The text is copied verbatim from `01-home.dc.html`, including `[your bands]` (OPEN_ITEMS).
- `Майя → Пчёлка Майя` is wrapped in `<span lang="ru">` (SPEC §8).
- Meta description: "Junior in Data Science and Statistical Science (B.S. in both, May 2028)." This is the first sentence of the abstract, as SPEC §8 asks. Title: "Maiia Gareeva".
- **Whitespace pitfall:** Astro's HTML compression drops a line break between an inline closing tag and the next element, which lost spaces in "Keefe, T. M." and "evidence. [poster]". Runs of inline links are therefore kept on one source line.

### D7. Verification method
Headless Chrome via `playwright-core`, using the system Chrome and kept in a scratch dir, not in the project. It captured 1440 light, 1440 dark (localStorage preset) and 390 mobile, and ran behaviour checks:
- A first visit with system dark gives light.
- The toggle persists, and `data-theme` is already `dark` when `<body>` is parsed after a reload.
- With storage throwing, the toggle still works and the production build throws no error. The dev server shows an error, but it comes from Astro's dev toolbar, not from site code.
- Author link hover gives a 2px underline.
- `/#contact` scrolls as far as the page allows.

### D8. Interests copy (owner change, 2026-12-11)
The owner replaced the text of section 04 Interests. The layout and styles are unchanged; only the copy differs from 01-home.dc.html now.
- **Intro:** "Outside the lab I am usually outdoors. If any of these is yours too, I am in!"
- **First item:** "Documentary photography" / "Favourite photographer: Dmitry Markov. See my own work on its separate site." The owner wrote "Documenting photography" and "in its separate site"; with the owner's leave to polish, these became the genre name "Documentary" and "on its separate site", plus a final full stop. The "Photographs: a separate site ↗" link under the list is unchanged.
- **Music:** "System of a Down, Three Days Grace, DDT, Bi-2, Breaking Benjamin, Korol i Shut, Rammstein, Aria, Thousand Foot Krutch." This replaces "Russian rock and metal. [your bands]". Two band names were corrected from the owner's message: "Breaking Benjaming" -> "Breaking Benjamin", "Thousand Foot Krunch" -> "Thousand Foot Krutch".

### D9. GopherEye dataset link removed (owner change, 2026-12-11)
In 03 Papers and posters, the GopherEye (BLIP-2 Q-Former) entry ends with `[poster]` only; the owner removed the `[dataset]` link. The same link was removed from /research/gophereye (change 03, D-note there).

### D10. Co-author links (owner change, 2026-12-11)
In 03 Papers and posters, three author links that were `#a` stubs now go to the owner's chosen pages: D. F. Keefe -> https://ivlab.cs.umn.edu/ (IV/LAB), T. M. Kowalewski -> https://mrdlab.github.io/ (his lab), C. Yang -> https://bbe.umn.edu/people/ce-yang. They open in the same tab, like the site's other external links. The remaining authors (E. Foley, A. Reischer, M. Gareeva, C. Shen, N. Padilla) stay `#a` until the owner gives links.

### D11. Concerts line (owner change, 2026-12-11)
The owner asked for a line after the band list saying they love concerts and inviting people along, in the site's voice. Interests › Music now ends: "Big fan of concerts: if one of them comes to town, let's go together." Short and plain like the rest of the section; it pairs with the intro "If any of these is yours too, I am in!".

### D12. Abstract credits the lab's pipeline (owner change)
The owner said "my pipelines turn CT angiograms" is incorrect. The abstract now says: "I adapted the lab's Python pipeline, which turns CT angiograms (TopBrain 2025, TopCoW 2024) into vessel trees, and used it to grow the simulator's set from 1 to 25 patient anatomies."

### D13. Data work and format wording (owner change, 2026-12-14)
The tagline and abstract say "work with data" instead of "build data". The ground-truth format is described as being designed now, with a schema that also connects the lab's surgical twin apps; it is not finished.

## Risks / Trade-offs

- **[Mobile header overflow: inherited from the design]** The `<nav>` in the design is `display:flex` with no `flex-wrap`. At 390 px, the nav plus the toggle is wider than the viewport, so the page scrolls to ≈460 px, the toggle sits off-screen and the black header stops short. The design screenshot `01-home-mobile.png` shows the same thing (rendered 454 px wide). It is kept as designed per the "do not change the design; ask" rule. → The proposed fix is to add `flex-wrap: wrap` to the nav (the toggle wraps to a second row). It awaits the owner's decision.
- **[Unoptimised portrait]** The home portrait is the full 1932×2576 JPG (≈650 KB) until change 04 swaps in `<Picture>`. → Accepted temporarily; change 04 owns performance.
- **[Inert zoom buttons]** The portrait and logo buttons show a zoom cursor but do nothing yet. → Change 04 wires them up. Temporary.
- **[`#a` links]** Clicking an author name jumps to a non-existent anchor. → Kept as designed until the owner supplies URLs.

## Open Questions

- Should the phone header nav wrap (D-Risks, first item), or stay exactly as designed?
- Should Access "cv.pdf" point to `/cv` (as the design link does) or download `/cv.pdf` (as its label says)?
