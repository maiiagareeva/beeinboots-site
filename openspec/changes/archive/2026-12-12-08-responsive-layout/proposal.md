## Why
On phones the site had overlapping text, squeezed columns and content running off the screen. The owner asked for it to adapt to different browser sizes and devices.

## What Changes
- Every page fits and stays readable from 320 px to 1920 px wide.
- The research header, the /research rows, the CV entries and the home Interests section rearrange on narrow screens; large titles scale down.
- Design sources: all pages in docs/design-reference/*.dc.html, and the mobile notes in docs/SPEC.md (nav wraps under the logo, no hamburger menu). This departs from the `-mobile.png` screenshots where they show the same faults.

## Out of scope
New sections, colours, fonts, copy, or any redesign of the desktop layout.

## Impact
CSS only, in the research header, footer, stats and project layout, and in the home, research, CV, photos, series and About pages. Adds a requirement to the `quality` spec.
