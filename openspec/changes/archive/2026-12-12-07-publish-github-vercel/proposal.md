## Why
The owner wants the code on GitHub and the site public at https://maiiagareeva-beeinboots.vercel.app (the URL already on her CV). Right now, the other website is already running under this, stop it. I want this website to be available under this domain.

## What Changes
- Create the public GitHub repo maiiagareeva/beeinboots-site with gh and push main (docs/DEPLOY.md §1).
- Create the Vercel project maiiagareeva-beeinboots (Astro preset) linked to the repo; production on main, previews on pull requests (§2).
- Set `site` in astro.config.mjs to the production URL.
- Run Lighthouse again on production.

## Out of scope
Custom domain (a later change), analytics.

## Impact
External: a public repo and a public website. Only run after the owner says "push" and then "deploy" in the session.
