# CLAUDE.md: BeeInBoots site

You are building Maiia Gareeva's personal website from an approved, FINAL design. Your job is a faithful implementation, not a redesign. The project uses **OpenSpec**: work only inside the active change, follow its `tasks.md`, tick the boxes as you go, and stop at the last task.

## Where things are
- `openspec/changes/0X-…/`: the prepared changes, applied in number order (01 → 07). Each holds proposal.md, specs/, tasks.md.
- `openspec/config.yaml`: project context and rules (read it).
- `docs/design-reference/*.dc.html`: the exact page sources. Inline styles are the spec. `{{tokens}}` are theme variables, `<sc-if>` is the lightbox, `/_blob/<id>` are images (mapping: docs/SPEC.md §6).
- `docs/static-preview/*.html`: the same pages with tokens resolved; open them in a browser to compare.
- `docs/design-reference/screenshots/`: 1440 px and 390 px renders. They use a fallback font; the real font is Geist.
- `docs/SPEC.md` (behaviour), `docs/CONTENT.md` (facts), `docs/OPEN_ITEMS.md` (placeholders), `docs/DEPLOY.md`.
- `docs/assets/`: the owner's original images and CV.

## Hard rules
- Do not change the design: no added shadows, rounded cards, gradients, animations, icons, emoji, sections, or Tailwind. If something looks wrong, ask.
- Font: Geist only. No serif, no monospace, anywhere.
- Never invent copy. Keep `[bracketed placeholders]` verbatim. Keep the owner's wording even with spelling errors (OPEN_ITEMS lists them).
- Light theme by default; theme persists across pages with no flash.
- Every real photo opens in the lightbox. Series cards navigate. Placeholders do nothing.
- Never push, create repos or deploy unless the owner says so in this session. Never commit secrets.
- If a task conflicts with the design files, the design files win; tell the owner.

## Commands
- `npm run dev`: http://localhost:4321
- `npm run build && npm run preview`: production check
- `npx astro check`: types
- `openspec list`, `openspec validate --changes`, `openspec status --change <name>`
