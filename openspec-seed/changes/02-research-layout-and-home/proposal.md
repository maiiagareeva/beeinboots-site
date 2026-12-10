## Why
The home page is the first thing professors and hiring managers see. It also establishes the shared research layout (header, footer, theme) that every research page reuses.

## What Changes
- `src/layouts/ResearchLayout.astro`: black header (docs/SPEC.md §3.1), footer (§3.2), head meta, no-flash theme script.
- Theme toggle (§4.1): light by default, persisted in localStorage `bib-theme`, label names the mode you switch to.
- `/` implemented from docs/design-reference/01-home.dc.html; dark look from 10-home-dark-reference.dc.html.
- Logo note in the sidebar (§4.2), but WITHOUT the lightbox yet: the note renders, enlargement arrives in change 04.

## Out of scope
Other research pages (03), lightbox (04), image optimisation (04).

## Impact
New layout, header/footer components, theme script, index page.
