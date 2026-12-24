# Frontend and UX review

## Design brief

The owner selected the current blue aquatic identity, an aquarium led homepage, experienced hobbyists as the primary audience, and an approachable experience for beginners. The visual direction is a premium aquarium boutique with grouped navigation, prominent homepage photography and compact catalog cards.

The concepts are local studies with illustrative content. No production redesign has been selected or implemented. The hero buttons retain the live site's labels and filled blue and outlined styles.

## Local concepts

Start `npm run dev` and open `/docs/prototypes/frontend-review/index.html`. Use the concept selector to compare the same content at each size.

| Concept | Approach | Tradeoff |
| --- | --- | --- |
| 1 · Refinamento | Light overlay on the existing full width aquarium image, restrained blue controls | Most familiar, with less separation between copy and image |
| 2 · Galeria | Separate copy and framed photography, serif headline | Clearer image and text hierarchy, with more vertical space on phones |
| 3 · Panorama | Dark blue overlay across an immersive aquarium image | Strong atmosphere, with contrast dependent on the overlay |
| 4 · Revista | Image first on phones, warm paper tones and editorial type | More editorial character, with a warmer palette to evaluate |
| 5 · Coleção | Deep blue panel with a three image collection | Shows more aquatic subjects, with more visual detail to scan |

Desktop and phone captures are in [evidence/frontend-review](evidence/frontend-review/). The original homepage captures are `home-before-*` and the studies are `concept-<number>-*`. The prototypes demonstrate composition and grouping. Search, cart and category links are illustrative anchors.

## Findings and proposed changes

| Priority | Surface | Finding | Proposed change |
| --- | --- | --- | --- |
| High | Navigation | The fixed mobile menu lists every category and has no accessible name or explicit expanded state. A long menu can exceed the viewport. | Group categories, label the toggle, expose its state and provide a scrollable menu. |
| High | Search | Results and category filter badges use clickable elements without native keyboard activation. | Use links for results and buttons with pressed states for filters. |
| High | Product page | The “Detalhes” accordion opens an empty panel. | Remove the empty panel until real details are available. |
| High | Footer | Contact inputs use placeholders without visible labels. The email field is not included in the prepared email. | Add associated labels and include the sender address in the email body. |
| Medium | Homepage | The long introduction and tall hero push category discovery below the first phone viewport. | Shorten the introduction with owner approval and bring grouped categories closer to the top. |
| Medium | Catalog | A single column on narrow phones makes browsing long lists slow. | Evaluate two compact cards per row with readable names, prices and stock. |
| Medium | Motion | Category bubbles and the featured carousel animate automatically. | Respect reduced motion and provide a way to pause automatic movement. |
| Medium | Cart | Clearing the whole cart is close to the checkout action. | Give the destructive action a confirmation or undo. |
| Medium | Shared UI | The sheet close control has an English accessible label. | Localize it and check touch target sizes throughout dialogs. |

## Existing strengths

The aquarium imagery and blue palette establish a recognizable identity. Product prices and stock use shared components, and loading, empty and retry states already exist in several catalog flows.

## Validation scope

The findings above combine source inspection with local homepage and prototype screenshots. They are proposals for owner review. The visual studies use local assets and illustrative product names. Before shipping any selected redesign, validate actual search, cart, product, legal and contact flows with fixture data, keyboard navigation, reduced motion and narrow touch viewports. Check contrast against the final images and colors.

## Decision

Select a concept and identify any elements to combine before implementing production UI changes. Record the owner's choices here as the review progresses.

## Small improvements for phones

The [live homepage](https://aquabila.vercel.app/) uses “Explorar Peixes” as the filled action and “Ver Plantas” as the outlined action. Keep those labels and their visual hierarchy.

Proposed refinements for owner selection

- Keep both actions within easy reach and allow them to wrap on very narrow screens.
- Group the mobile menu and keep it scrollable within the screen.
- Bring category links closer to the first viewport by reducing the homepage introduction and vertical spacing.
- Show clear stock and price information on compact cards, with large touch targets.
- Respect reduced motion and let visitors pause the featured carousel.

These are proposals for the production interface. The studies demonstrate the button styles and layout choices.

## Local validation

`npm run check` passed TypeScript, 52 unit and component tests, lint, the production build and 36 browser tests across desktop and mobile Chromium. The build reported an outdated browser database and a JavaScript chunk size warning.

The prototype browser tests check all five selections, menu opening and closing, and horizontal overflow. Screenshots use local images and illustrative products. Phone captures are 390 × 844 and desktop captures are 1440 × 900.

## Ponytail Review

The change adds a local design study, screenshots, review notes and browser checks. The production routes and data flow are unchanged. The concept selector accepts only the five supported values, and the menu uses native disclosure controls.

Verdict: Ship the review for owner feedback. The prototypes use illustrative links for search, cart and categories. Production interaction and accessibility checks remain necessary for any selected redesign.
