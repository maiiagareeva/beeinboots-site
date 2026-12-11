# Design

## Context

See proposal.md (Why) for the motivation. The requirements are in specs/lightbox and specs/image-delivery. Changes 02–03 left `<button class="zoom">` wrappers around the home portrait, the logo note, the CT figure and the poster, with plain `<img src={x.src}>` inside and no behaviour.

The design files show two overlays, both in `01-home.dc.html`:
- `{{logoOpen}}`: z-index 50, `rgba(0,0,0,.82)`, image `width: min(80vmin, 640px)`, white figure text, a close button labelled "Close the enlarged logo".
- `{{lbOpen}}`: z-index 60, `rgba(0,0,0,.88)` (`.9` in the photo designs), image `max 92vw × 84vh`, `object-fit: contain`, a close button labelled "Close the enlarged image".

Both have a full-screen transparent close button with `cursor: zoom-out`, a 13px `#D0D0D0` caption and "Click anywhere to close." in `#9A9A9A`. The captions come from the third argument of each `z(src, alt, caption)` call in the design scripts.

## Goals / Non-Goals

**Goals:**
- One lightbox for the whole site, configured per trigger through data attributes, so that change 05 only adds triggers.
- Pixel-faithful overlays, with no layout change to the pages when `<img>` becomes `<picture>`.
- Large images fetched only on open. AVIF/WebP responsive images everywhere on the research pages. CLS < 0.05.

**Non-Goals:**
- No photo-site wiring (change 05; it will render `<Lightbox backdrop={0.9} />` in the photo layout).
- No galleries, swipe or next/previous controls, because the design has none.

## Decisions

### D1. Native `<dialog>` + one delegated click listener
`src/components/Lightbox.astro` renders one `<dialog data-lightbox>` per page, placed in `ResearchLayout`.
- A single `document` click listener opens it for any `[data-zoom-src]` element. The attributes are `data-zoom-src`, `data-zoom-alt`, `data-zoom-cap`, and optionally `data-zoom-srcset` and `data-zoom-kind="logo"`.
- `showModal()` provides the top layer, an inert background and native Esc. Any click inside the dialog closes it, which is the design's "click anywhere".
- The `close` event (fired by both Esc and click) restores focus to the trigger and unlocks scroll. Scroll is locked with `document.documentElement.style.overflow = 'hidden'`.
- Focus moves to the close button on open.
- The dialog is unstyled and the design's overlay `div` sits inside it, copied value for value. The `logo` kind switches the backdrop to .82, z-index to 50, the image to `min(80vmin, 640px)` and the text to white. The close button's aria-label also switches to "Close the enlarged logo".
- *Alternative:* a custom `div` with a hand-rolled focus trap and Esc handler. Rejected, because `<dialog>` gives these natively in every current browser.
- *Alternative:* one lightbox instance per trigger. Rejected, because of duplicate markup and scripts.

### D2. Large image built at build time, fetched on open
`src/lib/images.ts` `zoomSrc(img, max = 2000)` calls `getImage()` to produce a WebP at `min(original width, 2000)` and returns its URL. The URL goes into `data-zoom-src`, and the `<img>` inside the dialog has no `src` until it opens. This satisfies "≈2000 px, load only when opened" (SPEC §4.3).
- The logo uses `logo-1000.jpg` → WebP 1000 as the source, with `logo-full-2000.png` → WebP 2000 as `2x` in `data-zoom-srcset` (SPEC §4.2).
- For the portrait, the zoom URL equals the largest `srcset` WebP, so it is often already cached.

### D3. `Photo.astro` wraps `<Picture>`
- It renders `formats={['avif','webp']}`, with the original format (jpg/png) as the `<img>` fallback.
- `widths` are 480/960/1440/2000, minus any that are larger than the original, plus the original width as the top step (no upscaling).
- It sets an explicit `width`/`height`, `decoding="async"`, and `eager` → `loading="eager" fetchpriority="high"`, otherwise `lazy`.
- `<picture>` gets `display: contents`, so the design's styles on the `<img>` (block, `width: 100%`, aspect-ratio) apply unchanged. Astro forwards the scoped-style attribute to `<img>`, so page-scoped classes such as `.portrait` and `.ct` still match.
- `sizes` are derived from the layout maths:
  - **Home portrait:** `(max-width: 967px) calc(100vw - 48px), 280px`. The sidebar wraps below 600 + 40 + 280 + 48.
  - **Project figures:** `(max-width: 975px) calc(100vw - 48px), min(872px, calc(100vw - 356px))`. The article wraps below 620 + 48 + 260 + 48, and is at most 1180 − 308 wide.
- The small logos (32 px header, 40 px note) use `<Picture>` with `densities={[1,2]}` instead of photo widths. A 480 px variant of a 32 px icon would be waste.

### D4. `picture > source { display: none }` (base.css)
With `display: contents`, the `<source>` children became flex items inside the header brand link and the logo note. Each source took a 10px gap, which pushed "beeinboots" 20 px right. Hiding the sources restores the design positions (verified: "beeinboots" at x=172, as in the screenshot).

### D5. Preload the Latin Geist 400/500/600 (ResearchLayout)
Throttled CLS on `/cv` at 1440 px was 0.23. While the fallback font showed, "Download PDF ↓" wrapped below the name, and it jumped up when Geist swapped in (`font-display: swap` from @fontsource). The three main woff2 files are now imported with `?url`, which gives the same hashed files the CSS references, and preloaded with `crossorigin`. After the change, CLS is ≤ 0.002 on every research page at 1440 and 390 px.
- *Alternative:* metric-matched fallback `@font-face` (size-adjust). That needs more code and is more fragile; preloading was enough.

### D6. Captions and alts
Captions follow the `z()` calls and the spec:

| Trigger | Caption | Alt |
|---|---|---|
| Portrait | "Maiia Gareeva, 2026." | |
| Logo | "beeinboots: Майя → Пчёлка Майя self-made-logo." (from the `logoOpen` block) | "BeeInBoots logo, enlarged: a honey-yellow bee between two white boots on a red background" |
| CT | "Three axial slices (S 1461–1475) of a TopBrain 2025 CT angiogram, with labeled vessel cross-sections." | "Three axial CT angiography slices with labeled vessel cross-sections" (from `z()`; the page image alt keeps its "circled in green") |
| Poster | "GopherEye poster, UROP Spring Symposium 2026." | |

**Known discrepancy:** the `lbOpen` block in `01-home.dc.html` hard-codes the caption `<i>Maiia Gareeva, 20 y.o., 2026</i>`, while its `z()` call, the dark reference (`{{lbCap}}`) and the spec say "Maiia Gareeva, 2026." The spec wins; the discrepancy is flagged to the owner.

## Verification

Run with Playwright and the system Chrome against `astro preview`, the production build:
- **Each trigger:**
  - The zoom URL is not requested before the click.
  - After the click, the dialog is open with the expected caption and alt, and `currentSrc` is the zoom WebP.
  - Backdrop colours are `.88` (photo) and `.82` (logo). Scroll is locked.
  - Esc closes, focus returns to the trigger, and scroll is restored.
- **Keyboard:** Tab plus Enter opens it.
- **Click close:** a click on the overlay closes it and returns focus.
- **Images delivered:**
  - Poster at 1440 px: the 960w AVIF.
  - Home at 390 px, 3× density: the 1440w AVIF.
- **GPS:** ImageMagick `identify '%[EXIF:GPS*]'` on the originals, and a raw `GPS` byte scan of all 45 files in `dist/_astro`, found nothing (sharp strips metadata by default).
- **CLS:** see D5.

## Risks / Trade-offs

- **[`showModal` top layer vs design z-index]** The design's z-index values (50/60) are kept on the overlay but have no effect inside the top layer. → No visual difference, because nothing else overlays the page.
- **[CT figure resolution]** The CT source is only 867 px wide, so it displays at natural size in the lightbox, and slightly upscaled (872 px) in the article at full desktop width. → A higher-resolution export from the owner would fix it.
- **[Build time]** Each image generates about 8–10 variants (≈4.5 s per build now). → It will grow with the photo site; Astro caches the variants.
- **[Font preload scope]** Only the Latin subsets are preloaded. The Cyrillic text in the logo note may still swap, but it is small and below the fold at 390 px. → Measured CLS is within budget.

## Open Questions

- Portrait lightbox caption: "Maiia Gareeva, 2026." (current) or the italic "Maiia Gareeva, 20 y.o., 2026" hard-coded in the design overlay?
