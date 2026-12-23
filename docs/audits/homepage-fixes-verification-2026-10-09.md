# Homepage fixes verified, 9 October 2026

Implemented the six findings from the homepage visual audit in the local project.

| Finding | Result |
| --- | --- |
| German tablet menu wrapping | Two-by-two category grid below 1024px, with an underline for each cell and a distinct selected state. Verified at 768px. |
| Footer heading obscured by navigation | Contact receives the shared 80px scroll offset. At 1186 × 600, the heading starts around y=136, below the navigation ending around y=85. |
| Small supporting text | Shared caption and supporting-text tokens use 12px and 13px. Applied to section labels, gallery captions, menu guidance, footer supporting text, and booking summary guidance. |
| Tall stacked reservation introduction | Heading, introductory copy, and short note share a compact layout between 768px and 1199px. The English introduction measures 110px at 1186px; the entire section is approximately 1039px versus 1141px in the original audit. |
| Calendar targets | Date buttons fill each calendar cell and are 44px high. Narrow-phone widths remain constrained by the seven-column calendar; no horizontal overflow was observed at 320px or 390px. |
| Reservation heading treatment | Gold italic accent added in both languages. Complete visible and accessible wording remains “Book a Table” / “Einen Tisch buchen”. |

Footer contact groups also stack into a single column below 380px to accommodate the larger labels comfortably. DESIGN.md documents the adjusted conventions.

## Verification

- `npm run lint`: passed.
- `npm test -- --runInBand`: 44 tests passed across 9 suites.
- `npm run build`: passed, including TypeScript and route generation.
- `npm run test:e2e -- e2e/reservation.spec.ts --project=chromium-desktop --project=chromium-mobile --workers=2`: 20 passed, 10 skipped by their existing desktop/mobile project conditions.
- `git diff --check`: passed.
- Browser review: German tablet and narrow mobile, English desktop and mobile, footer anchor navigation, and rendered size/overflow checks. The final production preview reported no browser console errors in either language.

The first E2E attempt encountered a Next.js dev-server lock from the visual preview. Stopped that preview and reran successfully with the isolated test servers. The production build was verified locally before release.

## Production deployment — 2026-10-09

Deployed the current working tree to the existing `deepakprabhs-projects/project-jilebi` Vercel project. The remote production build passed, and the tested production deployment was promoted successfully.

- Live URL: https://project-jilebi.vercel.app/en
- Deployment: `dpl_4t3uGD1m8dc9gbzs569ekahKSxbZ` (READY, production)
- Immutable URL: https://project-jilebi-mija4y4e9-deepakprabhs-projects.vercel.app
- Source: local changes based on `e3316ab`, branch `codex/jilebi-frontend-redesign`; no Git commit or push was made.
- Verified the primary domain alias points to the new deployment.
- Checked both languages on the live domain: correct heading accents, 44px calendar day targets, 13px gallery captions, 80px Contact offset, and no horizontal overflow at the default browser width.
- Verified the German tablet menu has an even 2×2 tab layout at 768px.
- Browser console error scans were empty; Vercel returned no error logs for this deployment in the post-release scan.
- Evidence: `production-tablet-menu-2026-10-09.png`.

Restored the normal browser viewport. No reservation was submitted.

## Updated previews

![Desktop booking section](desktop-booking-fixed-2026-10-09.png)

![German tablet menu](tablet-menu-fixed-2026-10-09.png)

![Corrected footer anchor](footer-anchor-fixed-2026-10-09.png)

![German mobile booking](mobile-booking-fixed-2026-10-09.png)
