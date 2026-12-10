# BeeInBoots website: start here

This folder is your future website repository. It already contains the final design, your images, the full specification, and **seven prepared OpenSpec changes**. Claude Code builds the site from them one at a time.

## What's inside

| Path | What it is |
|---|---|
| `setup.sh` | One-time setup: installs OpenSpec, copies in the prepared changes, starts git |
| `CLAUDE.md` | Rules Claude Code reads automatically |
| `openspec-seed/` | The prepared OpenSpec config and changes (copied into `openspec/` by setup.sh) |
| `docs/design-reference/` | Final page sources from the design canvas, plus `screenshots/` at 1440 px and 390 px |
| `docs/static-preview/` | The same pages as plain HTML. Double-click to open; links between pages work |
| `docs/assets/` | Logo, portraits, CT figure, poster, photo-site images, CV |
| `docs/SPEC.md` · `CONTENT.md` · `OPEN_ITEMS.md` · `DEPLOY.md` | Full spec, facts, placeholders to fill, deploy steps |

The screenshots show Arial because they were rendered offline. The real font is Geist; the static previews show it when you're online.

## The seven changes (build order)

| # | Change | What you get | You check |
|---|---|---|---|
| 01 | `01-scaffold-astro` | Empty Astro project, Geist, colours, your images | localhost:4321 opens; /cv.pdf works |
| 02 | `02-research-layout-and-home` | Black header, Light/Dark switch, footer, home page | Home looks like `01-home.png`; dark stays after reload |
| 03 | `03-research-pages` | Research, Thrombectomy, GopherEye, CV, 404 | Each page looks like its screenshot |
| 04 | `04-lightbox-and-images` | Click-to-enlarge, fast AVIF/WebP images | Portrait, logo, CT figure and poster enlarge with captions |
| 05 | `05-photo-site` | Photos home, series pages, About, "Did I photograph you?" | Hero keeps margins at any width; cards open series |
| 06 | `06-qa-pass` | Speed, accessibility, SEO, link check | Score table ≥ 95 |
| 07 | `07-publish-github-vercel` | GitHub repo + public site | maiiagareeva-beeinboots.vercel.app is live |

## Step by step (Mac)

**0. Install once:** Node.js 20+ from nodejs.org; Claude Code; GitHub CLI (`brew install gh`, then `gh auth login`).

**1. Set up the folder**
```bash
cd ~/Projects
unzip ~/Downloads/beeinboots-site.zip
cd beeinboots-site
./setup.sh
```
It ends by listing the seven changes. If validation complains, follow the message it prints.

**2. Build, one change at a time.** Run `claude` in the folder, then repeat this loop for 01 to 07:
1. Type `/opsx:apply 01-scaffold-astro` and let it work through the tasks.
2. It stops and tells you what to check. Open http://localhost:4321 next to the matching file in `docs/static-preview/`. If something differs, tell it in plain words, e.g. "the header is taller than in 01-home.png".
3. When you're happy, type `/opsx:archive 01-scaffold-astro`, then commit: `git add -A && git commit -m "feat: scaffold"`.
4. Go on to the next change.

Starting each change in a fresh Claude Code session (`/clear`) keeps it focused.

**3. Go public (change 07).** First go through `docs/DEPLOY.md` §4: fill or hide placeholders, get the PI's OK for the thrombectomy page, confirm both phone numbers. Then run `/opsx:apply 07-publish-github-vercel` and say "push", then "deploy", when it asks.

## After launch
Every update is a new change. For example, `/opsx:propose add-photos-superior-hiking-trail` writes a proposal; you review it, then apply and archive it the same way.

## If your OpenSpec shows other commands
Older versions use `/openspec:apply` instead of `/opsx:apply`. Update with `npm i -g @fission-ai/openspec@latest`, then run `openspec update` in this folder.
