# research-layout Specification

## Purpose
Defines the shared layout of every research page: the black header with logo, navigation and theme toggle, and the footer, so all research pages look and behave the same.

## Requirements

### Requirement: Research header
Every research page SHALL show the black header from docs/design-reference/01-home.dc.html: round 32px logo, "beeinboots" (600) and "/ Maiia Gareeva" (muted), and the nav Research · CV · Photographs · About · Contact followed by the theme toggle.

#### Scenario: Nav targets
- **WHEN** the owner clicks Research, CV, Photographs, About, Contact
- **THEN** they go to /research, /cv, /photos, /about and /#contact respectively

#### Scenario: Mobile header
- **WHEN** the viewport is 390 px wide
- **THEN** the nav wraps below the logo as in docs/design-reference/screenshots/01-home-mobile.png, with no hamburger menu

### Requirement: Research footer
Every research page SHALL end with a rule and the footer "© 2026 M. Gareeva · Minneapolis, MN" on the left and the email link on the right.

#### Scenario: Footer visible
- **WHEN** the owner scrolls to the bottom of any research page
- **THEN** the footer matches the home screenshot
