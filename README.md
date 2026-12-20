# AquaBila

An aquarium shop storefront built with React, TypeScript and Vite. Inventory and homepage images come from Google Sheets. Customers send orders through WhatsApp.

## Getting started

Use Node.js 22 and npm.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. The development server defaults to port 8080.

## Checks

```sh
npm test
npm run typecheck
npm run lint
npm run build
npx playwright install chromium
npm run test:browser
npm run check
```

All checks run locally. The existing lint errors are tracked in the repair roadmap. See [testing](docs/testing.md) for browser setup and evidence.

## Project guide

- [Architecture](docs/architecture.md) explains routing, inventory and cart behavior.
- [Google Sheets](docs/google-sheets.md) documents the current data format and migration.
- [Agent instructions](AGENTS.md) define the workflow for each prompt.
- [PR description](docs/pr-template.md) provides the local validation checklist.
- [Repair roadmap](docs/repair-roadmap.md) tracks the one-PR-at-a-time work.

Vercel builds with `npm run build` and serves `dist`. The repository includes a rewrite for client-side routes. Verify direct product links after deployment.
