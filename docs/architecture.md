# Architecture

## Data flow

The browser reads public Google Sheets CSV exports. Category pages and search use the shared inventory parser in `src/lib/spreadsheet.ts`. Search fetches all configured categories when opened. Product pages and saved carts also use the shared catalog. The homepage uses the same CSV reader for its separate image sheet. TanStack Query caches results in the browser.

Search displays available results with a warning and retry when some categories fail. If all categories fail, it shows a retry message.

The spreadsheet columns currently contain image link, name, price, description and stock flag. See [Google Sheets](google-sheets.md) for the contract and planned changes.

Category pages, navigation and search share the definitions in `src/lib/categories.ts`. Plant subcategories and legacy tabs are defined in `src/lib/plantCategories.ts`. Sheet names are exact and case-sensitive.

## Navigation

React Router serves category pages, plant subcategories and product pages. Product URLs contain a permanent product ID and a name slug. Permanent cart IDs are independent of category. Until IDs are added, unique names provide temporary links. Old row-number links resolve by unique name.

The product page distinguishes a missing product from an unavailable catalog. If some sheets fail and the product cannot be found, it offers a retry. Previously loaded products remain visible with a warning if a refresh fails.

The homepage featured-fish section distinguishes loading, empty and failed responses. A failed request without cached fish offers a retry.

The shared stock badge interprets the sheet flag consistently in catalog cards, product pages and search. Unknown flags do not imply availability.

## Cart and checkout

The cart context stores items in browser localStorage under `aquabila-cart`. Prices are stored in cents, with null for unknown prices. The drawer builds a WhatsApp order when all prices are known and a quote request without a total otherwise. There is no server-side order processing or inventory reservation. Availability is confirmed by the shop.

Open tabs receive cart changes through the browser storage event. The latest stored cart wins if tabs change it at the same time. Invalid quantity updates are ignored, and setting a quantity to zero removes the item.

## Source maintenance

The application uses only the UI components imported by its routes and shared components. Remove unused components and their direct dependencies together. Keep the npm lockfile in sync with `package.json`.

## Hosting

Vite produces static files in `dist`. Vercel rewrites routes to `index.html`. Google Sheets must be readable by the browser for live inventory to work.

## Smart loading

Routes load their page code on demand. On an idle, online connection without a data-saving or slow connection signal, the app preloads the homepage and fish page code and their sheet data. Category links and product cards preload on user intent. Product pages read their own sheet first and search the full catalog only when a product cannot be resolved there, including moved product IDs.

Sheet inventory and homepage image links are stored locally after successful requests. Data is fresh for five minutes and may be displayed for up to 24 hours with a warning once stale. Storage failures leave the in-memory cache available. A failed refresh never verifies a price.

Checkout fetches the relevant sheets without using the cache. The customer confirms the verified prices and stock before opening WhatsApp. If verification fails or a price or stock status is unknown, the customer can request a quote without a total. A changed cart or a confirmation older than one minute requires another check. The shop still confirms availability.
