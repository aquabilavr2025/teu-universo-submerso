# Google Sheets

## Current format

Each inventory tab contains these columns in order.

| Column | Meaning |
| --- | --- |
| A | Image URL or Google Drive share link |
| B | Product name |
| C | Price in euros, such as `12,50` or `1250.50` |
| D | Description |
| E | Stock flag, `1` for in stock and `0` for made to order |

Stock is a flag, not a quantity. Only `1` means in stock and `0` means made to order. Missing or invalid flags are shown as “Encomende para confirmar a disponibilidade”. The homepage image tab, `Fotos Página Inicial`, uses a label and image URL instead. Tab names are case-sensitive. Category mappings live in `src/lib/categories.ts` and `src/lib/plantCategories.ts`.

CSV is exported directly to the browser. Do not put private information in these sheets.

The shared CSV reader supports quoted commas, escaped quotes and multiline fields. Inventory headers are optional. A first product row is retained even when its image URL contains words such as “image”. Descriptions preserve line breaks from CSV or HTML line breaks.

## Permanent product IDs

Column F is `Product ID`. Use a lowercase `p-` prefix followed by a version 4 UUID, such as `p-11111111-1111-4111-8111-111111111111`. IDs must be unique across the entire workbook and must never change when rows move or names change. Never reuse an ID for a different product.

Until a valid unique ID is present, the site uses a unique name in that tab for the link. Rows with ambiguous names and no usable ID cannot be opened. Duplicate IDs fall back to unique names. Old row-number links resolve by unique name and redirect to the current URL. Permanent IDs remain the same across categories. Saved category-prefixed permanent IDs migrate to the permanent ID when found. Older row and name IDs migrate only when the category and exact name match one product. Unmatched entries remain unchanged.

## Owner migration

1. Back up the workbook and add `Product ID` in column F of each inventory tab. Leave columns A–E unchanged.
2. Count the product rows. Generate that many IDs locally with `node scripts/product-ids.mjs generate <count> > /tmp/product-ids.txt`. Replace `<count>` with the number of rows.
3. Paste the generated values into column F alongside the corresponding products. Use values, not formulas. Do not regenerate IDs for existing products.
4. Copy the ID column values without the header into a local text file, one ID per line. Run `node scripts/product-ids.mjs validate /path/to/ids.txt` for each tab. Also validate a combined file containing IDs from all tabs to catch duplicates across categories. Fix missing or duplicate values before continuing.
5. Check a product link, reorder two rows, and confirm the same link still opens the same product. Keep the backup until validation is complete.

The application supports both formats during migration. The owner performs all live sheet edits. The script only reads local files and generates IDs.

## Prices and quotes

Use a non-negative euro amount with at most two decimal places. Portuguese and international thousands separators, including spaces, are supported. A blank or invalid price is displayed as “Preço sob consulta”. A numeric zero is a valid price.

The cart refreshes saved prices when the current catalog loads and calculates totals in integer cents. If any item has an unknown price, the WhatsApp action requests a quote and omits the total. Old saved zero prices are treated as unknown because the previous version also used zero for missing prices.
