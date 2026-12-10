# SPEC: BeeInBoots personal website

Owner: Maiia Gareeva (UMN, B.S. Data Science + B.S. Statistical Science, May 2028).
Audience: hiring managers and professors (research site), and ordinary people and strangers she photographed (photo site).
Feel: "rough scientist". The research site looks like an arXiv abstract page. The photo site is a separate, quieter, contemporary room.

---

## 1. Sitemap and routes

There is one Astro project with two "rooms" that use different layouts.

| Route | Layout | Design file (`docs/design-reference/`) | Notes |
|---|---|---|---|
| `/` | Research | `01-home.dc.html` | Home and abstract; sections 01–05; `#contact` anchor |
| `/research` | Research | `02-research-index.dc.html` | List of projects |
| `/research/thrombectomy` | Research | `03-project-thrombectomy.dc.html` | Kowalewski Lab project |
| `/research/gophereye` | Research | `04-project-gophereye.dc.html` | GopherEye project |
| `/cv` | Research | `05-cv.dc.html` | HTML CV; link to `/cv.pdf` |
| `/cv.pdf` | static | `docs/assets/cv/maiia-gareeva-cv.pdf` | Copy to `public/cv.pdf` |
| `/photos` | Photo | `06-photos-home.dc.html` | Hero, intro, series grid, "Did I photograph you?" band |
| `/photos/[series]` | Photo | `07-photos-series.dc.html` | Generated from a content collection; the first series is `pouring-rain` |
| `/photos/found` | Photo | `08-photos-found-phone.dc.html` | "Did I photograph you?" (designed mobile-first at 390×844) |
| `/about` | Photo | `09-about.dc.html` | "Hi, I'm Maiia." Research nav "About" links here |
| `404` | Research | n/a | Plain: header, "Page not found", link home. Same tokens |

Link mapping inside the design files (`*.dc.html` → route):

| Design link | Route |
|---|---|
| `Rough.dc.html` | `/` |
| `Research.dc.html` | `/research` |
| `Project.dc.html` | `/research/thrombectomy` |
| `GopherEye.dc.html` | `/research/gophereye` |
| `CV.dc.html` | `/cv` |
| `Photos.dc.html` | `/photos` |
| `Series.dc.html` | `/photos/pouring-rain` |
| `Found.dc.html` | `/photos/found` |
| `PhotoAbout.dc.html` | `/about` |
| `#contact` | `/#contact` (from other pages) |
| `#s2`, `#s3` | `/photos/superior-hiking-trail`, `/photos/jake-cooks-park` |

`10-home-dark-reference.dc.html` is the home page in dark mode, for visual reference only. It is not a route.

## 2. Design tokens

### 2.1 Typography (both rooms)
- `font-family: 'Geist', Helvetica, Arial, sans-serif`. Load from Google Fonts with `display=swap` and `preconnect`, or self-host with `@fontsource/geist`. Self-hosting is preferred, because it avoids a third-party request and layout shift.
- Research room base: `15px / 1.6`. Headings and sizes are inline in the design files; copy them exactly.
- No serif and no monospace anywhere, including the CV, citations and dates.

### 2.2 Research room themes (CSS custom properties on `<html data-theme>`)

| token | light (`white`, default) | dark (`dark`) |
|---|---|---|
| `--bg` | #FFFFFF | #121212 |
| `--fg` | #111111 | #ECECEA |
| `--muted` | #444444 | #B8B8B4 |
| `--faint` | #777777 | #8C8C88 |
| `--rule` | #E2E2E2 | #2C2C2C |
| `--strong` | #111111 | #ECECEA |
| `--hdr-bg` | #111111 | #000000 |
| `--hdr-fg` | #FFFFFF | #ECECEA |
| `--hdr-muted` | #9A9A9A | #6E6E6A |
| `--link` | #1A4FBF | #8AB4F8 |
| `--accent` (header bottom border, 4px) | = `--strong` | = `--strong` |
| `--badge-fg` (text on the "current" badge) | = `--bg` | = `--bg` |

Template token → CSS variable: `{{bg}}`→`--bg`, `{{fg}}`→`--fg`, `{{muted}}`, `{{faint}}`, `{{rule}}`, `{{strong}}`, `{{hdrBg}}`, `{{hdrFg}}`, `{{hdrMuted}}`, `{{link}}`, `{{linkLine}}`→`transparent`, `{{accent}}`, `{{badgeFg}}`.

The design tool also had `paper`, `light gray` and `night` variants. They are **not** shipped; the values are in the `<script>` of each `.dc.html` if wanted later.

### 2.3 Links (arXiv style)
```css
a{color:var(--link);text-decoration:underline;text-decoration-color:transparent;text-underline-offset:2px}
a:hover{text-decoration-color:currentColor;text-decoration-thickness:2px}
header a{color:var(--hdr-fg)}
```
- Links are blue with no underline; the underline appears on hover.
- In citations every author is a separate link, and **M. Gareeva** is bold.
- Add `:focus-visible` outlines (2px currentColor, offset 2px) for keyboard users.

### 2.4 Photo room (no theme toggle)
- bg `#F4F4F2`, text `#111111`, secondary `#555555`, faint `#777777`, rules `#CFCFCF`, placeholders `#4E4E4E` to `#A9A9A9`.
- Links here are black/inherit and underlined (see the footer and About page), not blue.
- The "Did I photograph you?" band is a `#111111` block with white text.

## 3. Layouts

### 3.1 Research header (every research page)
- Black bar (`--hdr-bg`), inner max-width 1180px, padding `10px 24px`, 4px bottom border `--accent`.
- Left: round logo (32px, `logo-300.jpg`), then **beeinboots** (600), then "/ Maiia Gareeva" in `--hdr-muted`. Links to `/`.
- Right nav, gap 20px: **Research · CV · Photographs · About · Contact**, then the theme toggle.
- The toggle is a pill button (1px `--hdr-muted` border, radius 999px, padding `2px 10px`, 13px) with a half-filled circle SVG. Its label names the mode you switch **to**: shows "Dark" in light mode and "Light" in dark mode. `aria-label="Switch between light and dark mode"`.
- Mobile: the nav wraps under the logo (flex-wrap), as in the `-mobile.png` screenshots. No hamburger menu.

### 3.2 Research footer
A rule above it; "© 2026 M. Gareeva · Minneapolis, MN" on the left and the email link on the right (see the home screenshot).

### 3.3 Photo header and footer
- Header padding `22px 32px`. Logo (round), "Maiia Gareeva" plus "photographs" in grey. Nav: **Series** (`/photos#series`) · **Did I photograph you?** (`/photos/found`) · **About** (`/about`).
- Footer: "© 2026 Maiia Gareeva · all photographs are mine" on the left; "By day I do research: research site ↗" on the right, linking to `/`.

## 4. Components and behaviour

### 4.1 Theme (research room)
- Default **light**. Persist in `localStorage['bib-theme']` (`'light'|'dark'`). Do **not** follow `prefers-color-scheme` unless the owner asks; she chose light as the default.
- No flash: an inline blocking script in `<head>` sets `document.documentElement.dataset.theme` before first paint. Wrap localStorage access in try/catch.
- The toggle updates `data-theme`, its own label, and localStorage. All research pages share it.

### 4.2 Logo note (home sidebar)
- A small logo with the text "**beeinboots**: Майя → Пчёлка Майя. Boots for mountains."
- Clicking it opens the lightbox with `logo-1000.jpg` (use `logo-full-2000.png` for 2x) and the caption "beeinboots: Майя → Пчёлка Майя self-made-logo." plus "Click anywhere to close." Take the exact markup from `01-home.dc.html`.

### 4.3 Lightbox (both rooms)
- Every real photo, figure and poster opens it on click, and so does the logo note.
- Exceptions: series cover cards and the "Next series" teaser **navigate** instead; grey placeholders do nothing.
- Markup and style are in the `<sc-if value="{{lbOpen}}">` blocks:
  - fixed overlay `rgba(0,0,0,.88)` (research) / `.9` (photo), z-index 60
  - image `max-width:92vw; max-height:84vh; object-fit:contain`
  - caption 13px `#D0D0D0`, plus "Click anywhere to close." in `#9A9A9A`
  - `cursor: zoom-in` on triggers, `zoom-out` on the overlay
- Captions are the third argument of each `z('/_blob/…','alt','caption')` in the design scripts. For example, the home portrait caption is "Maiia Gareeva, 2026."
- Implement it as one small vanilla script or a native `<dialog>`.
  - Triggers are `<button>` elements or images with `data-zoom-src`, `data-zoom-alt` and `data-zoom-cap`.
  - Close on click anywhere and on **Esc**; return focus to the trigger; lock body scroll.
  - Load the large image (≈2000px) only when the lightbox opens.

### 4.4 Photo hero (`/photos`)
- Full content width with 32px side margins on every screen.
- `aspect-ratio: 2/1; min-height: 280px; object-fit: cover; object-position: 50% 100%`.
- The overlay title "Pictured Rocks National Lakeshore 2025" sits at `left 3%`, `top 14%`, `max-width 65%`, `font-size: clamp(36px, 6.5vw, 112px)`, `line-height .95`, weight 600, `letter-spacing -0.045em`, colour #111, `opacity .5`.
- The whole hero opens the lightbox.

### 4.5 Series cards and series page
- Cards: 3 columns (a 1-column stack on mobile), `aspect-ratio 4/5`, `object-fit: cover`. Keep each card's `object-position` from the design: Rainy `50% 0%`, Jake Cook's `50% 86%`.
- Normalise the fixed px heights in the design to the 4:5 box.
- Each series is an entry in a content collection `src/content/series/<slug>.md` with frontmatter: `title, place, year, cover, order, photos: [{src, alt, place, date, layout: 'full'|'half'|'center'}]`, and the body text.
- The series page has:
  - breadcrumb "Series / Rainy"
  - big title
  - intro line
  - a photo sequence (full width, then two halves, then a centred one, as in the design)
  - captions "01 · [Place], [date]"
  - a rule, then a "Next series" teaser with a thumbnail
- Series known now:
  - `pouring-rain`: "PouringRain", Moscow, cover `rainy-moscow.webp`
  - `superior-hiking-trail`: Duluth, cover `superior-hiking-trail.webp`
  - `jake-cooks-park`: Minneapolis, cover `jake-cooks-park.webp`
- Other photos stay as `[photo]` placeholders until Maiia adds files.

### 4.6 "Did I photograph you?" (`/photos/found`) — v1 has no backend
- Date and Place fields plus a **Find** button.
- Filter client-side over `src/data/photos.json` (`{id, series, src, date:'YYYY-MM-DD', place, tags[]}`), built from the series collections at build time.
- Results show as a grid with a "Download" button (the original file) and a "Ask me to take it down" `mailto:maiiagareeva@gmail.com?subject=Please remove photo <id>`.
- Empty state: "Nothing yet for that date and place. Write to me." with a mailto link.
- The same form also appears as the black band on `/photos`; submitting it goes to `/photos/found?date=…&place=…`.

### 4.7 Contact
`/#contact` (home section 05) holds: email, +1 (952) 219-5728 (`tel:+19522195728`), +7 (926) 718-46-18 (`tel:+79267184618`), linkedin, github, cv. There is no contact form and no separate contact page.

## 5. Per-page notes
Match each page to its design file and screenshot. Notes beyond what the file shows:
- **Home:**
  - Two-column layout: main `flex: 999 1 600px`, sidebar ≈280px, gap 40px. On narrow screens the sidebar drops below the main column.
  - The sidebar portrait is `portrait-standing-home.jpg`, full 3:4 uncropped, with caption "The author, 2026."
  - "current" badge in the submission history.
  - Section numbers 01–05 in small grey.
- **Research index:** a list of the two projects linking to their pages.
- **Thrombectomy:**
  - The CT figure `topbrain-ct-slices.png` is the hero, with a lightbox.
  - Sections 01 Problem · 02 What I built · 03 Results · 04 What's next.
  - Show the paper citation exactly as in the design.
- **GopherEye:**
  - The poster image opens in the lightbox.
  - Sections 01 Approach · 02 Results · 03 What I would do next (placeholder).
  - `[poster]` and `[dataset]` links are placeholders.
- **CV:**
  - An HTML version with uppercase section heads, as in the design.
  - "[last revised 9 Dec 2026]".
  - A Download PDF link to `/cv.pdf`.
- **About:**
  - Image left (`portrait-horizontal-about.jpg`), text right.
  - It stacks on mobile: image first, then text.
  - The portrait caption in the lightbox comes from the design file.

## 6. Assets: blob id → file

| `/_blob/…` id | File in `docs/assets/` (copy to `src/assets/`) | Used on |
|---|---|---|
| a6853bd6… | `brand/logo-300.jpg` | every header, logo note |
| 60420bc2… | `brand/logo-1000.jpg` | logo lightbox |
| — | `brand/logo-full-2000.png` | favicon source and OG; 2x lightbox |
| 797d5b63… | `portraits/portrait-standing-home.jpg` (1932×2576) | home sidebar |
| 99087d45… | `portraits/portrait-horizontal-about.jpg` (2576×1932) | `/about` |
| c7a597db… | `research/topbrain-ct-slices.png` (867×347) | thrombectomy |
| a0c6d7dc… | `research/gophereye-poster.png` (4032×2268) | GopherEye |
| 35aa684c… | `photos/pictured-rocks-hero.webp` (2715×1810) | `/photos` hero |
| e5b53716… | `photos/rainy-moscow.webp` | Rainy cover and photo 01 |
| 56ecda2b… | `photos/superior-hiking-trail.webp` | card and teaser |
| b230ce6a… | `photos/jake-cooks-park.webp` | card |

Put the images in `src/assets/…` so Astro optimises them. Put the CV in `public/cv.pdf`.

## 7. Images and performance ("photos load instantly")
- Use `astro:assets` `<Picture formats={['avif','webp']}>` with `widths=[480, 960, 1440, 2000]` and correct `sizes`.
- Set explicit width and height (no layout shift). `loading="lazy"` everywhere except above-the-fold images: the hero, the home portrait and the project heroes get `loading="eager" fetchpriority="high"`.
- Strip EXIF GPS from all photos at build time (sharp does this by default; verify it). The photos are of strangers and of places.
- Later, when the archive grows past ~200 photos, move the originals to Cloudinary or Cloudflare R2 and keep only the JSON in the repo. **Not in v1.**
- Targets: Lighthouse ≥ 95 for Performance, Accessibility, Best Practices and SEO, on mobile and desktop. LCP < 2.0s and CLS < 0.05 on the Vercel preview.

## 8. SEO, meta and accessibility
- `<title>`: "Maiia Gareeva" (home); "Research · Maiia Gareeva"; "CV · Maiia Gareeva"; "Photographs · Maiia Gareeva"; and so on.
- Meta description from the home abstract's first sentence. OG image: a 1200×630 card generated from `logo-full-2000.png` on `#902A2C` plus the name in Geist, or the home portrait. Favicon from the logo (32, 180 apple-touch, 512).
- `lang="en"`. On Russian text, add `lang="ru"` spans.
- Alt text comes from the design files. Visible focus. Contrast meets AA in both themes.
- `sitemap.xml` via `@astrojs/sitemap`, and `robots.txt`.
- No analytics or cookies in v1. If asked later, use Vercel Analytics, which is cookieless.
