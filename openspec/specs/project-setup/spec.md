# project-setup Specification

## Purpose
Defines the project foundation for the BeeInBoots site: a static Astro build, the global design tokens and Geist font, and the owner's assets in place for every later page.

## Requirements

### Requirement: Astro project builds and runs
The repository SHALL contain an Astro project with static output, TypeScript strict, and npm scripts `dev`, `build`, `preview` and `check`.

#### Scenario: Dev server starts
- **WHEN** the owner runs `npm install` then `npm run dev`
- **THEN** a page is served at http://localhost:4321 with no errors in the terminal

#### Scenario: Type check passes
- **WHEN** `npx astro check` runs
- **THEN** it reports 0 errors

### Requirement: Design tokens and font are available globally
The project SHALL define the research light/dark tokens and photo tokens from docs/SPEC.md §2 as CSS custom properties, and SHALL load Geist (weights 300–700) as the only font family.

#### Scenario: Font is Geist
- **WHEN** any page is opened
- **THEN** computed `font-family` starts with Geist and no serif or monospace font is loaded

### Requirement: Owner assets are in the project
The project SHALL contain every image from docs/assets in src/assets with the same names, and the CV at public/cv.pdf.

#### Scenario: CV is served
- **WHEN** http://localhost:4321/cv.pdf is opened
- **THEN** the CV PDF downloads or displays
