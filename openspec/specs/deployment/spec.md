# deployment Specification

## Purpose
Where the site's source and public build live: the GitHub repository and the Vercel production deployment, and the owner's go-ahead they require.

## Requirements

### Requirement: Source on GitHub
The project SHALL be pushed to the public GitHub repository maiiagareeva/beeinboots-site on branch main, with no secrets, node_modules or build output committed, and only after the owner says "push".

#### Scenario: Clean repo
- **WHEN** the repo is viewed on GitHub
- **THEN** it contains source, docs and openspec folders and a README, and no .env or dist

### Requirement: Public site on Vercel
The site SHALL be deployed on Vercel as project maiiagareeva-beeinboots at https://maiiagareeva-beeinboots.vercel.app, redeploying on every push to main, and only after the owner says "deploy".

#### Scenario: Live routes
- **WHEN** each route from docs/SPEC.md §1 is opened on the production URL
- **THEN** it returns the page (HTTP 200) and /nope returns the 404 page
