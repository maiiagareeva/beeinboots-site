# research-pages Specification

## Purpose
Defines the research detail pages that hiring managers and professors read: the research index, the thrombectomy and GopherEye project pages, the HTML CV, and the not-found page.

## Requirements

### Requirement: Research pages match the design
/research, /research/thrombectomy, /research/gophereye and /cv SHALL reproduce their design files (02–05 in docs/design-reference) exactly, including section numbering, citations and placeholders kept verbatim.

#### Scenario: Visual match
- **WHEN** each page is compared with its docs/static-preview file at 1440 px and its -mobile screenshot at 390 px
- **THEN** text, spacing, sizes and colours match

### Requirement: Internal links resolve
Every link copied from the design SHALL point to its route per docs/SPEC.md §1, and no link SHALL point to a .dc.html file.

#### Scenario: Contact from another page
- **WHEN** the owner clicks Contact on /cv
- **THEN** the browser goes to /#contact and scrolls to section 05

### Requirement: Not-found page
Unknown routes SHALL show a 404 page in the research layout with a link home.

#### Scenario: Unknown URL
- **WHEN** /nope is opened
- **THEN** the 404 page shows with the header and a link to /
