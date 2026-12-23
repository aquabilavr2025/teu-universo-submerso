# Testing and evidence

## Local checks

Use Node.js 22 and run `npm ci`. Run `npm test` for unit and React component tests, `npm run typecheck` for TypeScript, `npm run lint` for ESLint and `npm run build` for the production build.

Run `npm run test:watch` during development. Tests live in `tests/unit`. Shared setup runs in jsdom and clears browser storage after each test.

## Browser tests

Install Chromium with `npx playwright install chromium`, then run `npm run test:browser`. Playwright starts Vite on port 4173. Tests live in `tests/browser` and should intercept Google Sheets requests with local fixtures.

The browser suite runs on desktop Chrome and a touch-enabled Pixel 5 viewport. Smartphone emulation covers layout and touch interactions in Chromium. It does not replace testing on physical phones or Safari.

Failure traces and screenshots are written to `test-results`. Inspect a trace with `npx playwright show-trace <trace.zip>`.

## PR evidence

Include the failing case and the test that now passes. For visible changes, capture before and after screenshots with the same fixture and viewport. Include desktop and mobile when layout is affected. Save screenshots locally and attach them to the PR when available. Record the commit tested. Never use private customer data.

For logic-only changes, include test output and reproduction steps. Run `npm run check` locally to execute typecheck, tests, lint, build and browser tests. It reports every failed command and exits unsuccessfully if any fail. Lint treats warnings as failures, so new warnings must be resolved before delivery.
