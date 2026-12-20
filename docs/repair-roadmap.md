# Repair roadmap

Work on one feature branch and PR at a time. Start from the latest merged `main`, use `codex/<feature>`, and wait for the owner to merge before starting the next PR. Never merge automatically.

| PR | Feature | Status |
| --- | --- | --- |
| 1 | Testing and documentation foundation | Complete |
| 2 | Permanent product IDs and migration | Pending |
| 3 | Price validation and WhatsApp quotes | Pending |
| 4 | Cart reliability | Pending |
| 5 | Product page loading and recovery | Pending |
| 6 | Shared spreadsheet parsing | Pending |
| 7 | Stock consistency | Pending |
| 8 | Search performance and partial failures | Pending |
| 9 | Shared category definitions | Pending |
| 10 | Empty UI and unused props | Pending |
| 11 | Dead code and dependencies | Pending |
| 12 | Quality checks and delivery | Pending |

Each PR includes tests, relevant documentation and validation evidence. Update this table as work lands. Split independently reviewable fixes when needed.

## Baseline

The initial production build and TypeScript check pass. ESLint reports three errors in generated UI components and the Tailwind configuration, plus warnings. CI reports lint failures without blocking until PR 12 makes lint required.

The current app uses row-based product IDs and fetches global search inventory even while search is closed. These issues are scheduled above. Do not treat the current behavior as the desired contract.
