# Testing and evidence

## Local checks

Use Node.js 22 and run `npm ci`. Run `npm test` for unit and React component tests, `npm run typecheck` for TypeScript, `npm run lint` for ESLint and `npm run build` for the production build.

Run `npm run test:watch` during development. Tests live in `tests/unit`. Shared setup runs in jsdom and clears browser storage after each test.

## Browser tests

Install Chromium with `npx playwright install chromium`, then run `npm run test:browser`. On Linux CI, use `npx playwright install --with-deps chromium`. Playwright starts Vite on port 4173. Tests live in `tests/browser` and should intercept Google Sheets requests with local fixtures.

Failure traces and screenshots are written to `test-results`. Inspect a trace with `npx playwright show-trace <trace.zip>`.

## PR evidence

Include the failing case and the test that now passes. For visible changes, capture before and after screenshots with the same fixture and viewport. Include desktop and mobile when layout is affected. Attach images to the PR or link a CI artifact and record the commit tested. Never use private customer data.

For logic-only changes, include test output and reproduction steps. CI runs typecheck, unit tests, build and browser tests. Lint is currently advisory because of existing errors. The roadmap makes it required once those errors are fixed.
