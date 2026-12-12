## ADDED Requirements

### Requirement: Responsive layout
Every page SHALL be readable without horizontal scrolling or overlapping text from 320 px to 1920 px wide, in Chrome, Safari (WebKit) and Firefox, while widths of 1024 px and up keep the layout of docs/design-reference/screenshots.

#### Scenario: Phone
- **WHEN** any page is opened on a 320-430 px wide screen
- **THEN** nothing extends past the screen edge, no text overlaps other text, and on research pages the theme button sits on the logo row

#### Scenario: Multi-column content on phones
- **WHEN** /research, /cv or the home Interests section is opened on a phone
- **THEN** its columns stack into one
