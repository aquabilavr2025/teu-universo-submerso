# Repair roadmap

Work on one feature branch and PR at a time. Wait for the owner to merge the previous PR. With a clean working tree, run `git fetch origin`, `git switch main`, and `git pull --ff-only origin main`. Then run `git switch -c codex/<feature>` before implementation. Stop if the update fails; preserve local work. Never merge automatically.

| PR | Feature | Status |
| --- | --- | --- |
| 1 | Testing and documentation foundation | Complete |
| 2 | Permanent product IDs and migration | Complete |
| 3 | Price validation and WhatsApp quotes | Complete |
| 4 | Cart reliability | Complete |
| 5 | Product page loading and recovery | Complete |
| 6 | Shared spreadsheet parsing | Complete |
| 7 | Stock consistency | Complete |
| 8 | Search performance and partial failures | Complete |
| 9 | Shared category definitions | Complete |
| 10 | Empty UI and unused props | Complete |
| 11 | Dead code and dependencies | Complete |
| 12 | Quality checks and delivery | Ready for review |
| 13 | Full frontend and user experience review | Pending |
| 14 | Smart loading and performance | Ready for review |
| 15 | Website SEO improvements | Pending |
| 16 | Database migration, including product measurement units | Backlog |
| 17 | Inventory backoffice for database management | Backlog |
| 18 | New arrivals and promotions pop-up | Backlog |
| 19 | Payment implementation | Backlog |
| 20 | Content based on solaqua.net | Backlog — owner input needed |
| 21 | Customer sign-in (Iniciar sessão) | Backlog |

Each PR includes tests, relevant documentation and validation evidence. Update this table as work lands. Split independently reviewable fixes when needed.

## Baseline

The initial production build and TypeScript check pass. ESLint initially reported three errors in generated UI components and the Tailwind configuration, plus warnings. The errors have been corrected in PR 17. PR 12 resolves the remaining warnings and makes lint fail on warnings.

The original app used row-based product IDs and fetched global search inventory even while search was closed. Permanent ID support is now available. Search loads on demand.

## Delivery policy

Run checks and collect evidence locally. GitHub is used for branch management and pull requests only. No repository workflows or pipelines are required.

## Final frontend review (PR 13)

After the preceding repairs, use Ponytail Review to review the entire frontend and Impeccable to assess UX/UI, accessibility, colors, contrast, typography, navigation, touch targets, motion and loading and error states. Prioritize smartphones and also validate desktop layouts.

Create five distinct local visual prototypes and capture smartphone and desktop screenshots for each. Include a conservative refinement of the current design to show what could change while preserving its identity. Present the findings and options to the owner before implementing any redesign.

## Smart loading and performance (PR 14)

Brainstorm this together after the earlier repairs. Explore time-limited catalog caching across reloads, background refresh, lazy page and image loading, selective prefetching, and clear offline or stale-data messages. Consider how to refresh prices and availability before ordering.

Measure current and proposed loading times on smartphone and desktop connections. Agree on the design and scope before implementation.

The owner approved five-minute freshness, a 24-hour stale viewing limit, fresh checkout validation with explicit confirmation, quote fallback, and selective preloading. The frontend review remains in draft at the owner's request. Smart loading proceeds from main independently of that draft.

See [smart loading validation](smart-loading.md) for measurements and review evidence.

## Website SEO improvements (PR 15)

Audit the storefront's discoverability once the preceding feature is merged. Define and implement a reviewable SEO scope that covers:

- Unique Portuguese page titles and descriptions for home, categories and products.
- Canonical URLs and social sharing metadata for public pages.
- A sitemap and robots directives appropriate for the deployed URL structure, including a strategy for dynamically loaded products.
- Crawlable product and category links and valid structured data where accurate product information is available.
- Tests for metadata, canonical URLs and indexability, including missing products and catalog failures.

Validate generated output locally and document any hosting or Search Console steps for the owner. Do not deploy or change live data.

## Database migration and measurement units (PR 16)

Plan the move from Google Sheets to a database. Choose the database and migration approach with the owner before implementation. Preserve permanent product IDs and provide a validation and rollback plan.

Include a sale unit for each product, such as individual units, kilograms or litres. Store the price with its corresponding unit. Confirm the supported units and quantity precision with the owner. Define how to handle missing or invalid units in existing data without guessing from product names.

Update the storefront, cart, totals and WhatsApp orders to show the price basis and support fractional quantities where appropriate. Test existing products and saved carts, unit changes and rounding. Validate the migrated data locally before the owner performs any live migration.

## Inventory backoffice (PR 17)

Plan an authenticated backoffice alongside the database migration so the owner can manage product information without editing database records directly.

- Provide a searchable product list and forms to create and edit names, categories, descriptions, images, prices, sale units and availability.
- Keep permanent product IDs stable. Validate required fields, prices and units before saving and show clear Portuguese feedback.
- Restrict access to authorized staff and enforce permissions on the server. Include a way to review changes and recover from accidental edits.
- Make forms usable on smartphones and desktops. Test access control, validation, saving and storefront updates using local data.

Agree on staff access, change history and recovery requirements before implementation. Keep live data changes and deployment under the owner's control.

## Future feature ideas

- PR 18 — Add a pop-up to highlight new arrivals and promotions.
- PR 19 — Implement payments. Payment methods and checkout scope remain to be defined.
- PR 20 — Explore content based on solaqua.net. Ask the owner for input on the intended content and scope before planning implementation.
- PR 21 — Add customer sign-in. Agree on the authentication method and account features with the owner before implementation.
