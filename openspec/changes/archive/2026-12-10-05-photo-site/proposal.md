## Why
The photography site is a separate, quieter room for street photography and for strangers who were photographed.

## What Changes
- `PhotoLayout.astro` (docs/SPEC.md §2.4, §3.3): light grey room, own header and footer, no theme toggle.
- /photos from 06-photos-home.dc.html with the fluid hero (§4.4), intro, 3 series cards, and the black "Did I photograph you?" band.
- Content collection `src/content/series/` with pouring-rain, superior-hiking-trail, jake-cooks-park (§4.5); /photos/[series] from 07-photos-series.dc.html.
- /about from 09-about.dc.html.
- /photos/found from 08-photos-found-phone.dc.html with client-side search (§4.6), no backend.
- Lightbox from change 04 on every real photo; cards and the "Next series" teaser navigate.

## Out of scope
Uploading new photos (owner adds them later), any backend, analytics.

## Impact
New layout, content collection, four routes, photos.json generated at build.
