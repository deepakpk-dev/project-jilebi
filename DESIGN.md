# Jilebi visual system

## Final responsive visual pass, 20 October 2026

The user removed the hero photograph caption before production deployment.
Keep the hero photograph free of caption text in both languages.

Reference scaling now has readable minimum type sizes: 12px for compact labels
and actions, 14px for supporting captions and menu descriptions, and 16px for
main supporting copy. Hero values wrap instead of shrinking. Desktop controls
retain at least 44px height, and anchors account for the actual sticky header.
Menu captions grow naturally with their copy. Small-phone booking progress
places numbers above labels, and long German gallery captions wrap. At tablet
widths, the footer artwork sits below contact and legal information. Gallery
lightbox images use the available viewport height, preserving portrait photos
at a useful size. The narrowest navigation uses a smaller wordmark to keep the
booking action separate. These refinements preserve the approved imagery and
navy-and-gold direction.

## Natural outer-space backgrounds and asset cleanup, 20 October 2026

The approved background direction is natural midnight-navy outer space, with
subtle white/blue stars and no mandalas, spices, compass motifs or ornamental
flourishes. All seven backgrounds are in `public/images/jilebi/space/`; the
footer retains its building and trees with a small round full moon. The hero
uses the new background on desktop and mobile. On mobile, the footer artwork
fits the full width below its text so the building, trees and moon remain
visible. The booking card's mandala and
obsolete SVG ornament layers were removed. Superseded images in `public/`
were deleted after checking runtime references. Generation originals and
approval records remain outside `public/` in `output/imagegen/`. The newer
ten-photo set, including the chef in a white cap, remains active.

## Approved high-resolution images, 18 October 2026

The user approved integration of the generated image set. Active photographs and
all seven decorative backdrops are now WebP files in `public/images/jilebi/`,
using high-resolution exports with the reference aspect ratios. The cooking
photograph is the revised chef with a white chef cap, stirring curry in a copper
pot. The gallery caption describes that scene in German and English. Hero,
story, all four menu categories, gallery/lightbox, social previews and Restaurant
structured data use the new assets. The hero's rounded gold frame is rendered
in CSS because new photographs do not contain the old crop's baked-in corners.
The original screenshot crops were superseded and removed during the
20 October cleanup. Full generation prompts and
originals are retained in `output/imagegen/2026-10-18-approval/`.

## Measured reference refinement, 18 October 2026

The first supplied 724 × 2172 PNG is the approved visual target. `src/app/fidelity.css` follows `reference.css` and scales measured desktop geometry through `--r`. Active photography and decorative backdrops now come from that exact image under `public/reference/`, reproduced by `scripts/extract-reference-assets.mjs`. Original photo captions are masked so German and English captions remain HTML. The previous generated hero is retained but no longer active. All website text, prices, tabs, gallery interactions, and reservation controls remain HTML; source crops retain the supplied image resolution.

Below 900px the layout reflows, preserving readable controls and touch targets. The homepage navigation closes and releases the scroll lock when resizing into its 900px desktop layout. Legal and admin pages retain the light theme and their original navigation breakpoint. Existing prices, tomorrow-only booking policy, fixed-sitting guidance, real availability, and portfolio disclosure remain authoritative. English `/en` reproduces the reference language; German remains the default locale.

## Supplied design implementation, 18 October 2026

The attached Jilebi design now defines the homepage composition. `src/app/reference.css` follows the existing cosmic theme with deeper midnight navy, a fine gold starfield, native SVG mandala and compass linework, gold framed photography, and a compact illustrated footer. Hero copy and photograph sit side by side on desktop, with three hospitality values below the actions. Story photography stays on the left. The menu pairs a category photograph with priced rows. Reservations retain the live two-stage form, with confirmation shown as the third progress milestone. The six-image gallery uses tall bookends around four smaller photographs and opens a body-portal lightbox from thumbnails or the gallery button. Lightbox focus returns to its actual opener.

The earlier candlelit butter chicken asset was superseded by the approved photo set and removed during the 20 October cleanup; its historical ImageGen prompt is recorded in `docs/design/reference-implementation.md`. German remains the default language. Mobile sections stack, menu tabs retain two columns, and interactive controls keep 44px tap targets. Existing date policy, sitting guidance, loading/error recovery, and portfolio-demo disclosure remain visible. This supplied-reference direction supersedes earlier conflicting homepage layout notes below; admin and legal pages retain the light theme.

## Active navy homepage experiment

The approved `codex/jilebi-cosmic-blue-gold` experiment replaces the homepage's ivory and warm-paper sections with a continuous midnight navy background (#0A1230). Off-white (#F5F5F2) carries primary typography; gold (#C9A24B) marks emphasis, prices, labels, and booking actions, with pale gold (#EFD79A) for button highlights. Muted off-white (#BDC1CE) carries supporting copy. Preserve Georgia and Inter.

The theme is scoped in `src/app/cosmic.css` to `.cosmic-home` and its shared navigation. A fixed decorative SVG starfield sits behind content, with faint radial light and slow opacity animation. It does not intercept input or enter the accessibility tree. Reduced motion leaves the stars static. Existing photos gain rounded framing and a slow 3% hover zoom, while the hero photo has a gentle entrance. Existing layouts and gallery lightbox remain; no photo carousel is added.

The reservation form retains a light surface with local dark text tokens and gold primary buttons with navy text. Admin and legal pages retain the original theme. This experiment takes precedence over the baseline visual system below.

The critique refinement uses 12px hero metadata and action labels, 16px primary supporting copy, and 14px menu descriptions. On mobile, shorter copy, a smaller wordmark, and tighter gaps expose more of the food photograph in the first viewport. The booking calendar explains that online reservations start tomorrow and provides a same-day telephone link. Time ranges are fixed sittings: guests arrive at the start and keep the table until the displayed end. Availability failures offer an explicit reload action that preserves date and party size and is disabled while loading.

Headings vary by section: Story keeps its small numbered label and uses a full upright off-white heading with natural wrapping. Menu and Reservations retain their gold italic emphasis. Gallery closes the sequence with a larger, upright gold heading and no numbered label or forced line break. This gives the photographic section its own rhythm in both languages.

## Direction

A warm, photographic invitation to dinner. Diners browsing on a phone in daylight should immediately find the food, the atmosphere, and the booking action. Preserve the ivory foundation and restrained gold from PRODUCT.md.

## Color

Ivory #FDFAF5 is the main surface; charcoal #1C1C1C carries text and primary actions. Gold #C9923A is decorative, while gold-ink #8C631F provides readable small accent text. Sand #E8E0D4 separates content. The story and gallery use a warm paper surface, oklch(95.6% .018 80). The footer is charcoal with ivory text.

## Typography

Preserve Georgia for the brand and display headings, paired with the existing Inter body family. The wordmark uses a large, tightly spaced upright serif. Display headings use fluid sizing and occasional italic gold-ink emphasis, including the booking title in both languages. Uppercase tracking is reserved for navigation, section numbering, and compact labels. Body text remains sentence case with generous line height. Supporting labels use the 12px `--text-caption` token; gallery captions and menu guidance use the 13px `--text-support` token.

## Composition

Page order in both languages: Hero → Our Story (01) → Menu (02) → Reservations (03) → Gallery (04) → Footer. Visitors can book directly after browsing the food.

The hero pairs the oversized wordmark with one warm butter-chicken photograph in a thin ivory frame and a quiet caption. The photograph uses a landscape crop on desktop and tablet, and a slightly closer crop on mobile. Below 1024px, the copy and photograph stack. Short desktop viewports use smaller display type and tighter upper spacing to keep the hero actions visible. The story combines room photography with narrative copy. The menu pairs category photography with priced rows and keyboard-operable tabs. The gallery varies image sizes. The reservation section puts a welcome beside the existing two-step booking form. The footer groups contact information and hours under a final invitation.

## Page proportions

Use the hero as the visual anchor. Story, menu, reservations, gallery, and footer use vertical padding of clamp(3rem, 4.5vw, 5.5rem), reduced to 40px below 768px; retain the footer's 28px bottom padding. Section titles range from 36px to 60px, with reservations capped at 56px. Section eyebrows have a 16px bottom gap; heading rows separate from content by 32px on desktop and 24px on mobile. Body text and booking controls retain their sizes. Sections grow naturally with content.

Story photographs range from 360px to 440px high, with 300px on mobile. Menu photographs range from 360px to 440px, with the existing 160px mobile crop; desktop menu rows use 24px vertical padding. The gallery keeps all six photographs and its mosaic: regular image minimums are 170px, the featured image 375px, and the panorama 190px. Mobile minimums are 280px for the featured image and 160px for other images. Footer heading separation is 32px, and the information grid uses 32px upper and 40px lower padding.

## Interaction and accessibility

Keep booking actions visible in desktop and mobile navigation. Hidden mobile navigation must not expose focusable links. Menu tabs support arrows, Home and End with roving focus. Preserve the gallery lightbox and booking form focus handling. Use visible focus outlines and reduced-motion overrides. Motion is limited to opacity and transforms. All new visitor-facing copy belongs in both locale files.

## Responsive behavior

At narrow widths, sections stack, menu photographs become shorter, gallery images use two columns, and the booking calendar and options become one column. Menu categories use an even two-column grid below 1024px. Between 768px and 1199px, booking introduction and form stack while the calendar and time choices can remain side by side. The stacked introduction places its heading beside the copy and short note, keeping the calendar close to the invitation. Below 380px, footer contact groups use a single column. Footer anchor navigation uses the same sticky-header offset as the other sections. Check German as well as English before changing spacing.

## Booking surface

The booking form uses a subtly rounded warm-paper surface, restrained shadow, serif invitation, and compact two-step progress. A tinted calendar panel separates date selection from guest and time controls. Calendar date targets fill their cells and are at least 44px high; widths adapt to the seven-column layout on narrow phones. Unavailable days are quiet rather than struck through. Selected dates use solid gold-ink; selected time rows use a pale gold background and a checkmark. A bottom action bar summarizes date, guests, and time beside Continue. Contact fields and the confirmation state share this treatment. On mobile, the panels stack and the smallest screens give the action a full-width row.

## Assets

Use local restaurant and food photographs through next/image. Menu categories show representative dishes or drinks: samosas for starters, butter chicken for mains, gulab jamun for desserts, and mango lassi for drinks. The starter and drink assets are generated for the portfolio demo; prompts are recorded in docs/menu-image-prompts.md. Do not add invented reviews, awards, or ratings. Preserve the portfolio-demo notice and clearly labeled external directions link.
