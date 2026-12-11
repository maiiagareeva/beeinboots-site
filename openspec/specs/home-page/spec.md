# home-page Specification

## Purpose
Defines the home page at /, the first page professors and hiring managers see: the arXiv-style abstract, sections 01–05 and the sidebar, reproduced exactly from the design.

## Requirements

### Requirement: Home page matches the design
`/` SHALL reproduce docs/design-reference/01-home.dc.html exactly: title block, abstract, Methods/Tools/Languages table, sections 01 Current work, 02 Submission history (with "current" badge), 03 Papers and posters, 04 Interests, 05 Contact (id="contact"), and the sidebar (portrait with "The author, 2026.", Access links, Photographs link, logo note).

#### Scenario: Desktop match
- **WHEN** / is compared with docs/static-preview/01-home.html at 1440 px
- **THEN** text, spacing, sizes and colours match

#### Scenario: Dark match
- **WHEN** the theme is dark
- **THEN** the page matches docs/design-reference/screenshots/10-home-dark-reference.png

### Requirement: Citations follow the arXiv link style
Each author in a citation SHALL be its own link, M. Gareeva SHALL be bold, and links SHALL be blue without underline until hover.

#### Scenario: Hover underline
- **WHEN** the pointer hovers an author link
- **THEN** a 2px underline appears
