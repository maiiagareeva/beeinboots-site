# Design

## Context

See proposal.md (Why) for the motivation and specs/research-pages for the requirements. This change builds on change 01 (tokens, base.css) and change 02 (`ResearchLayout`, `Header`, `Footer`, `ThemeToggle`, the home page). The page sources are `docs/design-reference/02-research-index`, `03-project-thrombectomy`, `04-project-gophereye` and `05-cv.dc.html`. The 404 page has no design file; SPEC §1 describes it as "plain: header, 'Page not found', link home".

## Goals / Non-Goals

**Goals:**
- Reproduce the four pages value for value, in light, in dark and at 390 px.
- Map every design link to a route (SPEC §1), so that no `.dc.html` link survives in the build.
- Reuse the shared layout. Express the per-page differences of the header and footer as data, not as copies of the components.

**Non-Goals:**
- No lightbox for the CT figure or the poster, and no image optimisation (change 04). The figures keep the design's `<button class="zoom">` wrapper, so change 04 only adds behaviour.
- No content fixes for the placeholders. They stay verbatim (see Open Questions).

## Decisions

### D1. Layout `variant` for header/footer differences found in the design files
Comparing the headers and footers of the design files showed three versions:

| | home (01) | pages (02–04, 404) | cv (05) |
|---|---|---|---|
| header bottom border | 4px `--accent` | none | none |
| brand suffix | / Maiia Gareeva | / Maiia Gareeva | / archive of M. Gareeva |
| footer left | © 2026 M. Gareeva · Minneapolis, MN | same | © 2026 M. Gareeva |
| footer right | email | email · github · linkedin | "the PDF is generated from this page, so both stay in sync" |
| footer width | 1180 | 1180 | 860 |
| footer `id` | none | `contact` | `contact` |

`ResearchLayout` takes `variant: 'home' | 'page' | 'cv'` (default `'page'`) and passes it to `Header` and `Footer`. Home now passes `variant="home"`.
- In the design files, the Contact link on the subpages points to `Rough.dc.html#contact`, which maps to `/#contact` (home section 05). The footer `id="contact"` is kept for fidelity, but nothing links to it.
- *Alternative:* separate header and footer components per page type. Rejected: the differences are a border, a string and one line of links.

### D2. Shared pieces
- `ProjectLayout.astro` (03, 04) contains the breadcrumb `home > research > {crumb}`, then `main` (flex, gap 48) holding the article (`flex: 999 1 620px`) and the aside (`flex: 1 1 260px`, 14px). The element styles common to both project pages (h1 38px, meta line, TL;DR block, figure, `.p16`, `.list`, the "next" links, the aside `.stack`) live here as `article :global(...)` rules. Per-page details stay in the page: the CT image `background: #000`, the poster `border: 1px solid var(--rule)`, and the 14px top margin on the "main error" line, which uses `.p16.err` to beat the layout's specificity.
- Components: `Breadcrumb` (1180 px, or 860 px for the CV), `SectionHeading` (22px, number in `--faint`; the first one has a 44px top margin, the rest 40px), `Stats` (three-column figures row) and `SideBlock` (bold title; every block after the first has a top rule).
- The research index and the CV keep their styles scoped in the page, because nothing else uses them.

### D3. Removed the global `box-sizing: border-box` (corrects change 01)
Screenshot comparison showed the content edge at x=154 instead of 130 at 1440 px. The design files do not reset box-sizing, so `max-width: 1180px` plus `24px` padding renders 1228 px wide (content-box). The reset was removed from `base.css`, with a comment explaining why. This also fixes the home page. Any element in later changes that needs border-box must declare it inline, as the design's lightbox overlays already do.

### D4. Link mapping
Logo → `/`. Breadcrumb "home" → `/` and "research" → `/research`. Project rows and the "next:" links → their project routes. "Full CV →" → `/cv`. CV "project →" → `/research/thrombectomy`. CV "Download PDF ↓" → `/cv.pdf`; the design uses `#pdf`, and task 1.4 asks for the PDF link. Placeholder anchors (`#p`, `#poster`, `#data`, `#talk`) are kept as designed. Verification: `grep -r '.dc.html' dist` returns 0 results.

### D5. Titles and descriptions
- Titles follow the SPEC §8 pattern: "Research · Maiia Gareeva", "Robot-assisted thrombectomy · Maiia Gareeva", "GopherEye · Maiia Gareeva", "CV · Maiia Gareeva", "Page not found · Maiia Gareeva".
- Descriptions reuse text that already exists rather than inventing copy: the index intro line, each project's h1, and the home abstract's first sentence for the CV. Change 06 (SEO) may refine them.

### D6. 404
`src/pages/404.astro` uses the `page` variant. The "Page not found" heading takes the research index h1 style (40px/600/-0.03em) and its main padding, and the link "home" goes to `/`. No other copy is added. Astro serves this page for unknown routes in dev and in preview (verified: `/nope` returns 404 with this page).

### D7. GopherEye dataset link removed (owner change, 2026-12-11)
The Links block on /research/gophereye now lists "poster (PDF)" and "CPPG 2026 lightning talk" only; the owner removed "dataset on Hugging Face". The matching `[dataset]` link on the home page was removed too (change 02, D9). The text "curated the datasets" in the Role block and the data description stay.

### D8. CV project link for GopherEye (owner change, 2026-12-11)
The design's CV gives only the Kowalewski Lab entry a "project →" link (to /research/thrombectomy). At the owner's request the Agricultural Robotics Lab entry now ends the same way: "project →" to /research/gophereye, same markup and link style, inline after the last sentence.

### D9. GopherEye "What I would do next" (owner change, 2026-12-11)
Section 03 on /research/gophereye was the placeholder "[One or two honest sentences: …]". The owner gave the idea ("fully incorporate our model to our GopherEye application as an autonomous chatbot for easy interactions with info in the field") and asked for light polishing. It now reads: "Fully integrate our model into the GopherEye application as an autonomous chatbot, so information is easy to get through a simple conversation right in the field."

### D10. CPPG talk link (owner change, 2026-12-11)
In the Links block on /research/gophereye, "CPPG 2026 lightning talk" (a `#talk` stub in the design) now goes to https://cppg.umn.edu/bench-field-plant-genome-innovation. The CPPG mentions on / and /cv are plain text in the design and stay so. "poster (PDF)" is still a `#poster` stub.

### D11. Thrombectomy TL;DR credit (owner change)
The TL;DR on /research/thrombectomy now says "I adapted the lab's Python pipeline and used it to grow the simulator's set from 1 to 25 patient anatomies." It replaces "I wrote the Python pipelines that grew that simulator from 1 to 25 patient anatomies."

### D12. CV credits the lab's pipeline (owner change)
The Kowalewski Lab entry on /cv now says the owner adapted the lab's Python pipeline and used it to grow the simulator's set from 1 to 25 patient anatomies, matching D11 and the home abstract. cv.pdf is the owner's file and is unchanged.

### D13. Ground-truth format in progress (owner change, 2026-12-14)
The format is not finished, so the thrombectomy item starts with "In progress:" and the CV says "Currently designing". Both mention the schema that also connects the surgical twin apps. `cv.pdf` is the owner's file and was not changed.

## Risks / Trade-offs

- **[Mobile fidelity vs usability]** At 390 px the research index's 3-column row grid (`3fr 2fr 120px`) gets very narrow columns, the result figures wrap ("DMD / 2027"), and the header toggle overflows (see change 02). All of this matches the design's mobile screenshots, so it is kept. → It is the owner's call whether to adapt these for phones.
- **[CV wrap point]** Geist is narrower than the Arial used for the screenshots, so "Download PDF ↓" now fits beside the name (in the screenshot it wraps below). → This is a font-metric difference, not a layout change.
- **[CV footer claim]** "the PDF is generated from this page, so both stay in sync" is the owner's copy, but it is not true today: `/cv.pdf` is the owner's own file. → Flagged to the owner. Either the copy changes or the PDF gets generated later.
- **[Unoptimised figures]** The poster is a 4032×2268 PNG. → Change 04 swaps in `<Picture>`.

## Open Questions

- Keep, change or drop the CV footer sentence (see Risks)?
- Real URLs for the thrombectomy links (`#p`: paper, lab page, code), GopherEye (`#poster`, `#data`, `#talk`), and the text for `[libraries]`, `[imaging tools]` and GopherEye section 03 (OPEN_ITEMS).
