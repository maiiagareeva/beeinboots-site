# quality Specification

## Purpose
Release-quality bar for the whole site: Lighthouse, accessibility, link and copy integrity, and SEO metadata.

## Requirements

### Requirement: Performance and accessibility targets
Every route SHALL score at least 95 in Lighthouse Performance, Accessibility, Best Practices and SEO on mobile and desktop, with LCP under 2.0 s and CLS under 0.05.

#### Scenario: Report
- **WHEN** the QA pass finishes
- **THEN** a table of scores per route is given to the owner, with every route at or above target or its gap explained

### Requirement: No broken links or invented copy
The built site SHALL have no broken internal links, and no text that is not in docs/design-reference or docs/CONTENT.md.

#### Scenario: Link check
- **WHEN** a recursive link check runs on the preview server
- **THEN** it reports 0 broken internal links

### Requirement: Metadata
Each page SHALL have the title pattern from docs/SPEC.md §8, a meta description, OG image, favicons from the logo, and the site SHALL publish sitemap.xml and robots.txt.

#### Scenario: Share preview
- **WHEN** the home URL is pasted into a link preview tool
- **THEN** the title, description and OG image appear

### Requirement: Responsive layout
Every page SHALL be readable without horizontal scrolling or overlapping text from 320 px to 1920 px wide, in Chrome, Safari (WebKit) and Firefox, while widths of 1024 px and up keep the layout of docs/design-reference/screenshots.

#### Scenario: Phone
- **WHEN** any page is opened on a 320-430 px wide screen
- **THEN** nothing extends past the screen edge, no text overlaps other text, and on research pages the theme button sits on the logo row

#### Scenario: Multi-column content on phones
- **WHEN** /research, /cv or the home Interests section is opened on a phone
- **THEN** its columns stack into one
