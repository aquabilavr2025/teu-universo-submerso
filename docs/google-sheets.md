# Google Sheets

## Current format

Each inventory tab contains these columns in order.

| Column | Meaning |
| --- | --- |
| A | Image URL or Google Drive share link |
| B | Product name |
| C | Price in euros |
| D | Description |
| E | Stock flag, `1` for in stock and `0` for made to order |

Missing stock is unknown. The homepage image tab, `Fotos Página Inicial`, uses a label and image URL instead. Tab names are case-sensitive. Category mappings live in the catalog and search code.

CSV is exported directly to the browser. Do not put private information in these sheets.

## Planned migration

The permanent-ID change will add an ID column after the existing columns. The implementation PR will supply validation and exact migration instructions before any live sheet changes. The shop owner assigns IDs and updates the live sheets. IDs must remain unique and unchanged when rows move. Back up the sheet before migration.

Do not assign IDs based on row positions. Existing links and carts may be ambiguous after reordering. The migration must only resolve a legacy item when its identity can be established safely.
