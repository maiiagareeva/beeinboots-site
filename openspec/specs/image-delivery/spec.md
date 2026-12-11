# image-delivery Specification

## Purpose
Defines how the site's images are delivered so photos load instantly: responsive AVIF/WebP with explicit dimensions and no layout shift, and no location metadata.

## Requirements

### Requirement: Optimised responsive images
All images SHALL be served through astro:assets as AVIF with WebP fallback at widths 480/960/1440/2000 with correct sizes, explicit width/height, lazy loading below the fold and eager + fetchpriority high above it.

#### Scenario: No layout shift
- **WHEN** a research page loads on a throttled connection
- **THEN** CLS stays below 0.05

### Requirement: No location metadata
Built images SHALL contain no GPS EXIF data.

#### Scenario: EXIF check
- **WHEN** a built image from dist/ is inspected with exiftool
- **THEN** no GPS fields are present
