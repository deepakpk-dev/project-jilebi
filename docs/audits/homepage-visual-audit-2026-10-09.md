# Homepage visual audit, 9 October 2026

Overall verdict: the homepage is visually coherent. Preserve its palette, serif hierarchy, warm photography, restrained rules, and section numbering. The remaining work is responsive layout and readability polish, rather than a redesign or a blanket reduction in section sizes.

## Scope and evidence

Reviewed the deployed homepage at https://project-jilebi.vercel.app/en and /de through Chrome, using screenshots and rendered DOM measurements. Checked desktop at 1440 × 900, laptop around 1186px wide, tablet at 768 × 1024, and mobile at 390 × 844 and 320 × 760. Inspected every homepage section, mobile navigation, menu category switching, and both booking steps. No reservation was submitted. Restored the English homepage and cleared viewport overrides afterward.

Local source references identify the corresponding rules; deployment/source identity was not verified. This is a visual audit, not a complete accessibility certification or performance benchmark. No application code was changed.

## Section consistency

| Section | Assessment | Recommended treatment |
| --- | --- | --- |
| Navigation and hero | Strong hierarchy, visible booking action, clear serif wordmark, compatible photograph and colors. German hero actions wrap cleanly into separate rows at 320px. | Preserve the large wordmark and primary action sizing. |
| Story | Photography and narrative have a balanced relationship. Mobile order puts the story before the photograph. Heading and body styles match the rest of the page. | Preserve the composition. |
| Menu | Price alignment, row separators, category photography, and heading treatment are coherent. German tablet tabs have an uneven wrap. | Fix the tablet tab arrangement. |
| Reservations | Shares the palette and serif family. The rounded booking surface usefully groups a more complex task. The section grows noticeably at the stacking breakpoint. | Tighten the stacked introduction; preserve usable form controls. |
| Gallery | Varied image sizes provide rhythm. Repeating the hero dish as the featured photo connects the sections. Captions are too small for comfortable reading. | Retain the mosaic; increase caption sizes. |
| Footer | Dark surface provides an intentional conclusion. Contact groups remain clear on mobile. Supporting text is tiny, and Contact anchor navigation clips the heading. | Increase supporting text and apply the sticky-header anchor offset. |

## Verified findings

### P2: German tablet menu tabs wrap three plus one

At 768px, Vorspeisen, Hauptgerichte, and Desserts sit on the first row while Getränke sits alone below. The shared underline sits beneath both rows, so the selected indicator and grouping feel uneven. Mobile already has a clean two-by-two arrangement.

Recommendation: extend the deliberate two-by-two layout through the tablet range, or give the category controls enough width to retain a single row. Avoid an incidental three-plus-one wrap.

Source: `src/app/globals.css:167` and `:273`. Suggested command: `$impeccable adapt`.

![German tablet menu with uneven category wrapping](tablet-menu-2026-10-09.png)

### P2: Contact navigation hides part of the footer heading

Verified after scrolling settled at 1186 × 600: the footer starts at approximately y=0, its heading starts around y=57, and the sticky navigation ends around y=85. The heading is partially obscured. The footer has a computed scroll margin of 0px; other sections receive the anchor offset.

Recommendation: apply the sticky-header scroll offset to `#contact` or to all intended anchor targets, then check both desktop and mobile navigation.

Source: `src/app/globals.css:38` and `src/components/sections/Footer.tsx:8`. Suggested command: `$impeccable adapt`.

![Contact heading clipped by sticky navigation](footer-anchor-2026-10-09.png)

### P2: Secondary typography is too small

Rendered sizes include 10.4px section labels and gallery captions, 11.2px allergen guidance, and 9.6px footer-bottom text. They are internally consistent, but the reading effort is disproportionate to the otherwise generous page, especially on a phone.

Recommendation: use approximately 12px for decorative section labels and 12–14px for captions, guidance, and footer links. Keep body copy and heading sizes largely intact. Small text alone is not a WCAG violation; this finding concerns legibility.

Source: `src/app/globals.css:114`, `:187`, `:213`, and `.menu-footnote`. Suggested command: `$impeccable typeset`.

### P2: Reservation rhythm changes abruptly below 1200px

In the English first-step state, the reservation section measured approximately 825px tall at 1440px and 1141px at 1186px. Stacking is sensible, but the introduction, decorative note, and card heading create a long preamble before the date controls. At 1186px, the section is substantially taller than Story (609px) and Menu (723px).

Recommendation: compact the introduction and note once the section stacks. Keep the calendar and time controls comfortably sized. Equal section heights are unnecessary because each section carries different content.

Source: `src/app/globals.css:220` and `src/components/sections/Reservation.tsx:247`. Suggested command: `$impeccable layout`.

### P2: Calendar targets are smaller than the project's generous-touch intent

Calendar day buttons measured approximately 31 × 42px at 320px, and roughly 39 × 39px at tablet width. Most other booking controls are substantially larger. Narrow calendar cells deserve special attention because neighboring dates are easy to tap accidentally.

Recommendation: make the full day cell clickable where possible, retain separation, and increase height to at least 44px. Seven columns cannot all be 44px wide inside a narrow phone card, so optimize the practical target area rather than force overflow. This is a comfort recommendation, not an asserted WCAG AA failure.

Source: `src/app/globals.css:475`, `:495`, and `:512`. Suggested command: `$impeccable adapt`.

### P3: Reservation heading has a different editorial treatment

Story, Menu, and Gallery use an upright line with a gold italic accent. “Book a Table” uses one upright phrase. Its font size is already consistent: approximately 45px at 1186px and 55px at 1440px, matching the other major headings at those widths. The distinction is treatment, not incorrect size.

Recommendation: keep the direct booking wording if clarity is the priority. If tighter visual parity is desired, introduce a restrained accent in both languages without adding another large heading. The footer's plain heading remains appropriate for the closing section.

Source: `src/components/sections/Reservation.tsx:249`. Suggested command: `$impeccable polish`.

## What to preserve

- Consistent 40px mobile section padding and shared fluid desktop padding.
- Common major-heading scale, serif/sans pairing, and readable body line spacing.
- Ivory and warm-paper backgrounds with restrained gold accents.
- Rectangular primary actions and visible booking access in mobile navigation.
- Clean mobile stacking and no horizontal page overflow in the inspected 320px and 390px states.
- Visible input focus styling in booking step two and clear selected date/time treatment.

## Recommended order

1. `$impeccable adapt`: tablet tabs, footer anchor, and calendar targets.
2. `$impeccable typeset`: captions, guidance, and footer supporting text.
3. `$impeccable layout`: stacked reservation introduction.
4. `$impeccable polish`: final bilingual visual pass, including the optional reservation heading treatment.

No blocking visual issue was observed. Findings: five P2 issues and one P3 refinement. Recheck the same viewport sizes after changes, particularly German at 768px and Contact navigation on a short laptop viewport.
