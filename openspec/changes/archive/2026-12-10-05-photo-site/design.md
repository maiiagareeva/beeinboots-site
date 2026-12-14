# Design

## Context

See proposal.md (Why) for the motivation. The requirements are in specs/photo-site and specs/photoshoot-offer. Changes 01–04 provided the research room, the shared `Photo.astro` (AVIF/WebP `<Picture>`), `zoomSrc()` and the site-wide `Lightbox.astro` with a `backdrop` prop.

The photo room's design files are `06-photos-home`, `07-photos-series` (one series, Rainy, also as a 390 px mobile screenshot), `08-photos-found-phone` (390 px only) and `09-about`. They share a light grey `#F4F4F2` page, a header (30 px round logo, "Maiia Gareeva" 500 + "photographs" #777, nav at gap 24) and a footer ("© 2026 Maiia Gareeva · all photographs are mine" / "By day I do research: …"). There is no theme toggle, and the lightbox backdrop is `.9`.

During the apply, the owner replaced the "Did I photograph you?" finder (08) with a photoshoot offer (decision recorded 2026-12-10, task 5.1).

## Goals / Non-Goals

**Goals:**
- Pixel-faithful 06, 07 and 09 at 390–1920 px, built on the components from 02–04.
- Series as content, so that the owner adds photos by editing a Markdown file and dropping an image into `src/assets/photos/`.
- Every real photo opens in the lightbox. Cards and the "Next series" teaser navigate. Placeholders are inert.
- CLS < 0.05, and no GPS metadata in any served file.

**Non-Goals:**
- No backend, accounts, uploads or analytics.
- No photo finder (removed by the owner, see D6).
- No theme toggle in the photo room (the design has none).

## Decisions

### D1. Separate `PhotoLayout`, shared base
- `src/layouts/PhotoLayout.astro` sets `<body data-room="photo">`, renders `PhotoHeader` / `PhotoFooter` and `<Lightbox backdrop={0.9} />`.
- It has no theme script, so the photo room is always light.
- It reuses `base.css`, `FontPreload` (new: the Geist 400/500/600 preloads were moved out of `ResearchLayout` into a component), `Photo.astro` and `Lightbox.astro`.
- `PhotoFooter` takes `linkText`, because the design uses "maiia's research site ↗" on /photos and "research site ↗" on 07 and 09. Each page keeps its own wording.

### D2. Link styling with zero-specificity room rules
- Photo-room links are plain black with no underline, and underlined on hover: `:where(body[data-room='photo']) a {…}`.
- `:where()` keeps specificity at zero, so the explicit underlines in the design (footer link, the about links, breadcrumb) win without `!important`.
- The old global `header a` rule was removed. The research header sets `--link` / `--link-line` itself, so research header links stay white.

### D3. Series content collection
- `src/content.config.ts`: collection `series`, glob loader over `src/content/series/*.md`.
- Front matter fields:
  - `title`, `short` (breadcrumb and caption label: "Rainy"), `place`, `count`, `year`, `order`.
  - `cover` (`image()`), `coverPosition` (default `50% 50%`) and `coverBg`.
  - `photos[]`: `{ src?: image(), alt, place, date, tags, layout: full|half|center, bg? }`.
- The Markdown body is the intro paragraph.
- `src` is optional: a photo without a file is a placeholder.
- Entries:
  - **pouring-rain:** follows 07 exactly (01 real, 02–03 half placeholders, 04 centred placeholder).
  - **superior-hiking-trail and jake-cooks-park:** have no design. They copy the same structure, with their cover as photo 01. All bracketed placeholders are verbatim.

### D4. `/photos/[series]` from 07
- `getStaticPaths` sorts by `order`. "Next series" is the next entry, wrapping from the last to the first. The design links the teaser to `#series`; it now goes to the actual next page.
- Consecutive `half` photos are grouped into two-column rows, and `center` photos are 70 % wide.
- Real photos are zoom buttons:
  - Lightbox alt "{short}, photo {nn}", caption "{short} · {nn}".
  - The caption under each photo is "{nn} · {place}{, date}".
- Placeholders are plain `div`s: the background colour from `bg`, white 13 px "[photo]", no cursor or handler.
- Aspect ratios follow the design: 4/5 for halves, 3/2 for centre.

### D5. /photos and /about
- **Hero:**
  - Absolutely positioned cover `Photo` inside a 2:1 box (min-height 280), with 32 px side margins and object-position `50% 100%`.
  - Overlay title at `clamp(36px, 6.5vw, 112px)`, weight 600, opacity .5.
  - The whole hero is a zoom button.
- **Series cards:**
  - Links with a 4:5 cover box (`coverBg` behind, `object-fit: cover`, per-series `coverPosition`) and a "{place} · {count} photos" caption.
  - Below 600 px they become one column, per SPEC §4.5. The design's mobile screenshot shows the fixed heights breaking at that width.
- **/about:**
  - A flex-wrap row: image `flex: 3 1 560px`, text `flex: 2 1 380px`. On phones it wraps with the image first.
  - The text is verbatim, including "asscoiated" and "toung".
  - The portrait zooms with caption "Maiia Gareeva, 2026.".

### D6. Photoshoot offer replaces the finder (owner change)
- The first build followed 08:
  - a black band form on /photos (GET to /photos/found);
  - /photos/found with build-time `/photos.json`, client-side date/place filtering, tap-to-select, a "Download full size" link and a take-down mailto.
- The owner then asked to replace "Did I photograph you?" with a photoshoot offer, approving this wording:
  - **Nav:** "Photoshoot", linking to `/photos#photoshoot`.
  - **Band** (same black band styles, id `photoshoot`): heading "Want a photoshoot?", the line "Portraits, streets, mountains. Write to me and we'll pick a time and a place.", and a white "Write to me" link styled like the old "Find" button, `mailto:…?subject=Photoshoot`.
- Removed: `FindForm.astro`, `src/pages/photos/found.astro`, `src/pages/photos.json.ts`. /photos/found is now a 404.

### D7. Images
- Every photo goes through `Photo.astro`, with `sizes` written per layout.
- `fallbackFormat` is `jpg`, or `png` only for PNG sources. Without it, WebP originals produced large PNG fallbacks.
- First-screen images are eager with `fetchpriority="high"`. Zoom images are only fetched when the lightbox opens.
- The GPS check over `dist/_astro` found only byte-coincidences inside compressed data. `identify` reports no EXIF in the originals or any output.

### D8. First real photos (owner change, 2026-12-11)
- **Storage:** the owner's Lightroom exports (50 files, 564 MB, 10–34 MB each, no GPS) live in `photo-originals/`, which is git-ignored. `scripts/import-photos.mjs` uses sharp to write 2560 px mozjpeg q82 copies with no metadata into `src/assets/photos/<series>/` (30 MB for all 50). `astro:assets` makes the served sizes from those copies as before.
- **Captions:** the date comes from EXIF DateTimeOriginal (MM/DD/YYYY, like the owner's `[08/08/2026]`). Place stays `[Place]` and alt stays `[Describe the photo]`, except for the Rainy cover photo (DSC06661), which keeps the owner's `[Moscow, Leninsky Pr.]`.
- **Sequence:** shooting order. Layout by shape: landscape = full; two consecutive portraits whose aspect ratios differ by < 0.03 = half + half (so a pair always has equal heights); any other portrait = center. The grey placeholders are gone.
- **Covers:** each card cover duplicates one imported photo (Rainy = DSC06661, Superior = photo37, Jake = photo27). The cover files stay for the cards and teasers; the separate "photo 01 = cover" entries were replaced by the sequence.
- **Cost:** the build grew to about 1 min 50 s (783 files, 166 MB in `dist/_astro`). A visitor's first screen of a series page loads 150–700 KB of images; the rest load on scroll.

### D9. Hero caption (owner change, 2026-12-11)
The caption row under the /photos hero was the placeholder `[Title] · [City], [year]`. The owner supplied the three fields; it now reads "Kayaking · Pictured Rocks National Lakeshore, Michigan, 2025" (brackets dropped, the design's "Title · City, year" pattern kept). The counter `1 / [N]` stays a placeholder.

### D10. About text (owner change, 2026-12-11)
- **Paragraph 1** was replaced at the owner's request; they asked for a text "in my words" from their notes: camping is the best rest, mountains over the sea, diligent, deep in academia and research and loves being a scientist, most efficient under pressure and loves the rush. It now reads: "I'm a data science and statistics student, and right now I'm deep in academia: by day I build data for a robot that treats strokes. Being a scientist is what I love most, and I still think it's super cool. I'm diligent, and I'm at my best under pressure: a tight deadline gives me the push to finish anything, and honestly, I love the rush. To rest, I go camping. Mountains over the sea, always."
- **Paragraph 3** (the card / "Did I photograph you?" text, open since D6) now reads: "Have an idea for a photoshoot? Tell me, and let's make it happen." "Tell me" is an underlined mailto with the subject "Photoshoot", like the band's "Write to me".
- Paragraph 2, the subtitle (with the owner's spelling) and the gear line are unchanged.

### D11. About subtitle (owner change)
The /about subtitle is now "In my mother tongue, the name Maya is often associated with a bee." It replaces the earlier sentence that was kept with its original spelling.

### D12. About data wording (owner change, 2026-12-14)
Matches the corrected home tagline.

## Risks / Trade-offs

- **[Docs out of date]** docs/SPEC.md §4.6, CONTENT.md and OPEN_ITEMS.md still describe the finder. They are left untouched until the owner asks.
- **[Superior / Jake pages have no design]** They follow the Rainy pattern; since D8 they hold real photos.
- **[Rainy 01 is no longer full width]** The design shows photo 01 full width; with layout by shape it is the first of a portrait pair. Editing `layout:` in the series file changes it.
- **[Build time]** It grows with every photo (about 2 s per photo). Past ~200 photos, consider an image CDN (SPEC §7).
- **[Long titles on phones]** "PouringRain" at 72 px runs past a 390 px viewport, matching the design's mobile screenshot.
