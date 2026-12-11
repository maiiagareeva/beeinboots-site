# photoshoot-offer Specification

## Purpose
How visitors book a photoshoot from the photo room: the Photoshoot nav item and the black band on /photos with a mailto link.

## Requirements

### Requirement: Photoshoot offer
The photo room SHALL invite visitors to book a photoshoot: the photo header nav SHALL include "Photoshoot" linking to /photos#photoshoot, and /photos SHALL show the black band (#111111, white text) with the heading "Want a photoshoot?", the line "Portraits, streets, mountains. Write to me and we'll pick a time and a place." and a white "Write to me" button that opens an email to maiiagareeva@gmail.com with the subject "Photoshoot". This replaces the "Did I photograph you?" finder (owner's decision, 2026-12-10); there is no /photos/found page and no photos.json.

#### Scenario: Book from the band
- **WHEN** a visitor clicks "Write to me" in the band on /photos
- **THEN** their mail app opens a message to maiiagareeva@gmail.com with the subject "Photoshoot"

#### Scenario: Nav
- **WHEN** a visitor clicks "Photoshoot" in the photo header on any photo page
- **THEN** /photos opens scrolled to the photoshoot band
