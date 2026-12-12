# Design

## Context

See proposal.md (Why). An audit of 11 routes at 11 widths found 33 page/width combinations with overflow or overlapping text, all at 430 px or narrower. This record was written after the work was done (commit `d2cf1f1`, 2026-12-12); it was first filed under 06-qa-pass and moved here at the owner's request.

## Goals / Non-Goals

**Goals:** no overflow or overlap from 320 to 1920 px; desktop unchanged.

**Non-Goals:** no hamburger menu, no new design elements, no copy changes.

## Decisions

### D1. Research header
Up to 640 px the theme toggle is pinned to the logo row and the links wrap below. Up to 480 px "/ Maiia Gareeva" sits under "beeinboots".

### D2. Columns stack
One column for /research rows (up to 700 px), home Interests (640 px), and CV date and entry (600 px).

### D3. Fluid type, with the design size as the maximum
Photo intro h1 (64 px), series h1 (72), About h1 (56), project h1 (38), stats (30), the hero title on phones and the next-series title.

### D4. About subtitle
`height: 44px` became `min-height`, so longer text pushes the paragraph down. On desktop this adds about 16 px below the two-line sentence.

### D5. Phone numbers
Phone numbers no longer break across lines on / and /cv.

## Risks / Trade-offs

- The phone layout no longer matches the `-mobile.png` screenshots, on purpose.
- Devices were simulated, not physical.
- Lighthouse and axe were not re-run after this change; the last scores are those from 06 and 07.

## Results

- 0 overflow or overlap on 11 routes at 11 widths in Chrome, WebKit and Firefox.
- Touch checks passed at iPhone SE, iPhone 14 (portrait and landscape) and iPad Mini sizes: menu, theme button, lightbox open and close.
- At 1024 and 1440 px, pages are visually unchanged except /about at 1440 px (D4).
- Live site re-checked in WebKit after deploy: 0 problems.
