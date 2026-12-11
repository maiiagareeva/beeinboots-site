# lightbox Specification

## Purpose
Defines the click-to-enlarge lightbox shared by both rooms: which images open it, how it looks and closes, and how it stays accessible to keyboard users.

## Requirements

### Requirement: Click to enlarge
Real photos, figures, the poster and the logo note SHALL open a full-screen lightbox: backdrop rgba(0,0,0,.88), image max 92vw × 84vh with object-fit contain, caption in #D0D0D0 and "Click anywhere to close." in #9A9A9A, as in the <sc-if value="{{lbOpen}}"> blocks of the design files. Captions SHALL be the ones in the design files' z(...) calls.

#### Scenario: Open and close
- **WHEN** the owner clicks the home portrait
- **THEN** it opens enlarged with caption "Maiia Gareeva, 2026."
- **WHEN** they click anywhere or press Esc
- **THEN** it closes and focus returns to the portrait

#### Scenario: Logo
- **WHEN** the logo note is clicked
- **THEN** the large logo opens with the caption "beeinboots: Майя → Пчёлка Майя self-made-logo."

### Requirement: Accessible lightbox
The lightbox SHALL be keyboard-operable (triggers are buttons, Esc closes), lock page scroll while open, and load the large image only when opened.

#### Scenario: Keyboard
- **WHEN** a keyboard user tabs to an image and presses Enter
- **THEN** the lightbox opens
