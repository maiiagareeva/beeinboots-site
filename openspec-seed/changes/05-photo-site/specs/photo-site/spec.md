## ADDED Requirements

### Requirement: Photo pages match the design
/photos, /photos/pouring-rain, /about and /photos/found SHALL reproduce 06, 07, 09 and 08 in docs/design-reference, using the photo-room tokens (bg #F4F4F2) and the photo header/footer.

#### Scenario: Visual match
- **WHEN** each page is compared with its static preview and screenshots
- **THEN** text, spacing, sizes and colours match

### Requirement: Fluid hero
The /photos hero SHALL span the content width with 32px side margins at every viewport, keep aspect-ratio 2/1 with min-height 280px, object-fit cover and object-position 50% 100%, and overlay "Pictured Rocks National Lakeshore 2025" at clamp(36px, 6.5vw, 112px), weight 600, opacity .5.

#### Scenario: Any width
- **WHEN** the viewport is 390, 768, 1440 or 1920 px
- **THEN** the hero keeps its margins and 2:1 ratio and the title stays inside it

### Requirement: Series from content
Series SHALL come from a content collection (title, place, year, cover, order, photos[{src, alt, place, date, layout}]) and each SHALL get a page with breadcrumb, title, intro, photo sequence, numbered captions and a "Next series" teaser.

#### Scenario: Card navigation
- **WHEN** a series card is clicked
- **THEN** its series page opens (it does not open the lightbox)

#### Scenario: Placeholders
- **WHEN** a series photo has no file yet
- **THEN** a grey [photo] placeholder shows and is not clickable

### Requirement: About page layout
/about SHALL show the horizontal portrait left and the text right on desktop, stacked image-first on mobile, with the owner's text verbatim.

#### Scenario: Mobile
- **WHEN** the viewport is 390 px
- **THEN** the image is above the text
