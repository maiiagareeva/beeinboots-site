## Why
The owner wants every photo to enlarge on click, and photos must load instantly.

## What Changes
- One shared Lightbox component (docs/SPEC.md §4.3), usable in both layouts.
- Wire it to: home portrait, logo note (logo-1000 / logo-full-2000 with the "self-made-logo" caption from 01-home.dc.html), thrombectomy CT figure, GopherEye poster.
- Convert all research images to astro:assets <Picture> with AVIF/WebP, srcset and explicit dimensions (§7).

## Out of scope
Photo-site images (05 wires the same component there).

## Impact
New component and script; image markup changes on research pages.
