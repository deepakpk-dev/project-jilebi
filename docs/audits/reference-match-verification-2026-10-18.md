# Supplied reference verification

The homepage was compared with the user's first supplied design, `Jilebi_ A Little India, A Lot of Soul.png`, on 18 October 2026.

- Source: 724 × 2172. English desktop capture at 1440px, normalized to 724px: 2181px tall.
- Matched section proportions, source photography, gold edge artwork, compass, gallery mosaic, footer illustration, type scale, and spacing.
- Retained actual menu prices, booking policy and availability, translated copy, and portfolio disclosure. The reference's illustrative selected sitting and enabled button are replaced by the real booking state.
- Source photography is screenshot resolution; larger desktop screens enlarge those crops.

## Validation

- `npm run lint`: passed.
- `npm test -- --runInBand`: 47 tests passed across 10 suites.
- `npm run build`: passed, including TypeScript and all generated routes, after the final CSS adjustments.
- Existing `e2e/reservation.spec.ts`: 20 applicable desktop/mobile checks passed; 10 checks are intentionally skipped by device. Checks cover complete bookings in both languages, validation, capacity conflicts, retrying, changing reservations, mobile overflow, touch targets, footer links, and navigation.
- Browser verification: gallery image decoding, next-image navigation, Escape dismissal, opener focus restoration, and 800px → 950px navigation resize all passed. No page errors in the final manual browser run.
- Narrow 390px page: no horizontal overflow; all three hospitality values fit their containers and the eyebrow remains visible.

The usual E2E command could not start a second development server because the existing localhost:3000 server holds Next's development lock. Browser checks therefore used the existing server and the config at `output/playwright/reference-match/playwright.config.ts`, which runs the API-intercepted reservation suite. Full-stack `journeys.spec.ts` was not run against live services.

## Artifacts

- `output/playwright/reference-match/design-comparison.png`: supplied design on the left, rendered English page on the right.
- `output/playwright/reference-match/verified-desktop-en.png`: desktop capture.
- `output/playwright/reference-match/mobile-first-viewport.png`: final German mobile first viewport.
- `output/playwright/reference-match/verified-mobile-de.png`: full German mobile capture before the final eyebrow/value spacing refinement.
