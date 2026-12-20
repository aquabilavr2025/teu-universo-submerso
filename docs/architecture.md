# Architecture

## Data flow

The browser reads public Google Sheets CSV exports. The catalog hook maps rows to products. A separate search hook currently repeats some parsing and fetches all configured categories. The homepage has a separate image sheet. TanStack Query caches results in the browser.

The spreadsheet columns currently contain image link, name, price, description and stock flag. See [Google Sheets](google-sheets.md) for the contract and planned changes.

## Navigation

React Router serves category pages, plant subcategories and product pages. Product URLs currently contain a row number and a name slug. Row numbers can change when the sheet is reordered. The roadmap replaces them with permanent IDs.

## Cart and checkout

The cart context stores items in browser localStorage under `aquabila-cart`. The drawer builds a WhatsApp message from the cart. There is no server-side order processing or inventory reservation. Availability is confirmed by the shop.

## Deployment

Vite produces static files in `dist`. Vercel rewrites routes to `index.html`. Google Sheets must be readable by the browser for live inventory to work.
