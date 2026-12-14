## 1. Layout and home
- [x] 1.1 PhotoLayout.astro with header (logo, "Maiia Gareeva photographs", Series / Did I photograph you? / About) and footer
- [x] 1.2 /photos: fluid hero with overlay title and lightbox, intro, 3 cards (4:5, object-position per SPEC §4.5), black band form

## 2. Series
- [x] 2.1 Content collection schema and the three series entries (placeholders kept verbatim)
- [x] 2.2 /photos/[series] page with sequence, captions, Next series teaser

## 3. About and finder
- [x] 3.1 /about
- [x] 3.2 Build-time photos.json; /photos/found client-side filter, download, take-down mailto, empty state, query-string prefill

## 4. Verify
- [x] 4.1 Compare pages with static previews and screenshots at 390/768/1440/1920 px
- [x] 4.2 Real photos zoom, cards navigate, placeholders inert
- [x] 4.3 Report to the owner what to check and stop

## 5. Owner change (2026-12-10)
- [x] 5.1 Replace "Did I photograph you?" with the photoshoot offer: nav "Photoshoot", band with "Write to me" mailto; remove /photos/found, photos.json and the band form

## 6. Owner change (2026-12-11): first real photos
- [x] 6.1 `scripts/import-photos.mjs` (`npm run import-photos`): 2560 px JPEG web copies without metadata, YAML entries in shooting order, layout by shape
- [x] 6.2 Move the full-size exports to git-ignored `photo-originals/`; import 30 (PouringRain), 7 (Superior Hiking Trail) and 13 (Jake Cook's Park) photos and replace the placeholder sequences
- [x] 6.3 Build, check pages at 1440/390, lightbox on the new photos, CLS

## 7. Owner change (2026-12-11): hero caption
- [x] 7.1 Fill the /photos hero caption placeholder `[Title] · [City], [year]` with the owner's text: "Kayaking · Pictured Rocks National Lakeshore, Michigan, 2025" (`1 / [N]` stays a placeholder)

## 8. Owner change (2026-12-11): About text
- [x] 8.1 Rewrite the first /about paragraph about the owner as a person, from the owner's notes
- [x] 8.2 Replace the "If I photograph you… Did I photograph you?" paragraph with the photoshoot invitation ("Tell me" = mailto, subject "Photoshoot")

## 9. Owner change: About subtitle
- [x] 9.1 Replace the /about subtitle with the owner's corrected sentence

## 10. Owner change (2026-12-14): About data wording
- [x] 10.1 About: "I work with data for a robot"
