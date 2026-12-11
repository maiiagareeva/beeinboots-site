# theme Specification

## Purpose
Defines the light and dark themes of the research site: light by default, switchable from the header, remembered across pages and visits without a flash of the wrong theme.

## Requirements

### Requirement: Light and dark themes
Research pages SHALL support the light ("white") and dark themes with the exact token values in docs/SPEC.md §2.2, and light SHALL be the default for a first visit regardless of the system setting.

#### Scenario: First visit
- **WHEN** a visitor with no stored choice opens any research page
- **THEN** the page renders in the light theme

### Requirement: Theme toggle persists without flash
The header toggle SHALL switch themes, store the choice in localStorage key `bib-theme`, apply it on every research page before first paint, and label itself with the mode it switches to ("Dark" while light, "Light" while dark).

#### Scenario: Persisted choice
- **WHEN** the owner switches to dark and reloads or opens /cv
- **THEN** the page is dark from the first frame, with no light flash

#### Scenario: Storage unavailable
- **WHEN** localStorage throws (private mode)
- **THEN** the toggle still works for the current page and no error is thrown
