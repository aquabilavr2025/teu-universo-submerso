# Smart loading validation

## Fixture measurements

A local Chromium preview compared main with the feature build. The desktop viewport was 1440 × 900 with 150 ms added per sheet response. The Pixel 5 viewport used 600 ms. Times are single runs from navigation to the first homepage heading or product heading. They include local server and browser overhead and do not represent real network throughput.

| Page | Desktop before | Desktop after | Phone before | Phone after |
| --- | ---: | ---: | ---: | ---: |
| Homepage | 235 ms | 221 ms | 215 ms | 196 ms |
| Product | 287 ms | 286 ms | 887 ms | 882 ms |

The product run made 18 sheet requests before and 2 after, including idle homepage image preloading. Parallel requests kept the measured elapsed times similar. The production entry JavaScript decreased from 570 kB to 431 kB before compression. Route chunks load separately.

Run `node scripts/measure-loading.mjs` with baseline and feature production previews on ports 4181 and 4182. Set `BEFORE_PORT` and `AFTER_PORT` to override them. The script writes checkout screenshots under [evidence/smart-loading](evidence/smart-loading/). It uses fixture sheets and changes the price before checkout in the feature build.

## Tests

`npm run check` passed typecheck, 57 unit and component tests, lint, build and 36 browser tests. The build reports an outdated browser database.

Unit tests cover cache restoration, expiry, malformed storage and fresh checkout validation. Browser tests cover selective product loading, reload recovery, changed prices and quote fallback on desktop and a touch-enabled phone viewport.

## Ponytail Review

The final review caught and corrected legacy cart ID migration during checkout and added an offline notice. The shared sheet reader removes duplicate fetch logic. Checkout bypasses stored data and requires confirmation after validation. Legacy carts without a sheet require a full-catalog check. Product links still fall back to the catalog for moved products.

The measurements use simulated response latency and one run per viewport. Physical device and live Google Sheets performance remain unmeasured.
