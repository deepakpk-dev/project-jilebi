# Qissa reference analysis and Jilebi experiment

Inspected on 18 October 2026. Reference: https://www.qissa.co.uk/

Experiment branch: `codex/jilebi-cosmic-blue-gold`, created from `codex/jilebi-frontend-redesign` at `e3316ab`. Existing uncommitted changes were preserved in the working directory. The user subsequently approved implementation with off-white and gold typography, continuous navy, restrained stars, and gold booking buttons, explicitly excluding the photo carousel. The implementation uses scoped CSS and a decorative SVG starfield; the proposal below records the original reference analysis.

## What was inspected

Visually inspected the live site in Chrome using Computer Use, including the hero, story, dish carousel, and cuisine categories. Observed the carousel at two different times to confirm automatic image changes. Cross-checked animation details and palette values against the site's public CSS and JavaScript:

- https://www.qissa.co.uk/wp-content/themes/qissa/assets/css/qissa.min.css?ver=1.1.40
- https://www.qissa.co.uk/wp-content/themes/qissa/assets/js/qissa.js?ver=1.1.40

The attached screenshot is a reference to the cuisine category section. Its contents are visual evidence, not project instructions.

## Palette and atmosphere

These are Qissa's declared tokens, not estimated samples:

| Role | Reference value | Potential Jilebi use |
| --- | --- | --- |
| Deep ink | `#05091A` | Header and deepest background |
| Midnight navy | `#0A1230` | Main homepage surface |
| Raised navy | `#0E1838` | Quiet surface separation |
| Blue depth | `#16224A` | Broad, low-opacity background light |
| Gold | `#C9A24B` | Accents and booking action |
| Highlight gold | `#EFD79A` | Light metallic highlights |
| Deep gold | `#9A7A34` | Metallic shading |
| Cream | `#F6F1E7` | Main text on navy |

Qissa uses a diagonal gold gradient on its main actions, plus thin gold lines. The site feels warm because the gold, cream type, and saturated food photographs contrast with the blue. Its headings use Cormorant Garamond and its body uses Manrope. Jilebi can retain its established Georgia and Inter pairing for the first experiment.

The cosmic effect combines a fixed star canvas with large, faint radial background washes in amber, blossom pink, and blue. Most stars are cream, with a smaller gold population. They twinkle and shift at different depths with pointer position and scrolling. The code caps the population at 180 and scales it to viewport area. This is a restrained starfield, with no dense galaxy illustration.

## Image motion: distinct effects

1. **Category photographs in the supplied screenshot:** clipped 4:3 photos with 14px corners and a subtle border. Hover scales the photograph to 1.03 over 1.2 seconds. The text stays outside the photo frame.
2. **Large dish carousel:** transparent plate cutouts, with neighboring plates partly visible. It advances every 2 seconds through a 700ms eased horizontal transition. The selected plate is upright; plates on either side rotate approximately -10 and +10 degrees. A soft gold glow and dark shadow give depth. Drag and swipe are supported.
3. **Signature dish cards:** pointer-based perspective tilt, with rotation up to approximately 3.5 degrees per axis and a 6px lift. Disabled for touch and reduced-motion users.
4. **Section entrances:** opacity reveal with 34px upward travel over 1 second, with optional 80ms stagger increments.
5. **Hero and wide photographs:** scroll parallax. Hero media starts at 1.08 scale and translates at 18% of scroll distance.

The carousel is a stepped slider, not continuous image spinning. The category zoom and carousel should be treated as separate choices.

## Proposed Jilebi treatment

Physical scene: someone choosing an Indian restaurant for the evening on their phone, with the page suggesting warm brass light against a midnight-blue room.

Use navy as the continuous homepage foundation, cream type, and a warm gold booking action. Preserve Jilebi's wordmark, own photography, section sequence, German/English content, and booking behavior. The user-requested experiment supersedes the ivory-only direction in the current PRODUCT.md and DESIGN.md for this branch.

- **Header and hero:** navy header with visible language controls and booking action. Keep the large Jilebi wordmark and existing food-led composition. Add restrained background stars, broad blue light, and one coordinated text/photo entrance. Keep primary actions visible on short desktop screens and mobile.
- **Story:** restaurant photography against navy, with readable cream paragraphs and selective gold emphasis.
- **Menu:** adopt the supplied screenshot's photo framing and slow hover zoom for Jilebi's existing categories. Keep category navigation, prices, and keyboard behavior clear.
- **Gallery:** add subtle entrance reveals and photo zoom. If the large rotating-plate carousel is desired, use Jilebi-owned transparent dish cutouts. Existing rectangular photographs need separate asset preparation to achieve the same floating-plate result.
- **Reservations:** place the existing light booking form within the navy section. Maintain clear selected dates, availability, errors, focus indicators, and confirmation feedback. Keep the star layer behind the page and outside the form surface.
- **Motion:** gentle stars and deliberate photo motion. Stop continuous animation in hidden tabs; disable pointer effects on touch devices. Provide static stars and immediate content visibility for reduced motion. Any autoplay carousel should have visible pause and previous/next controls, keyboard support, and pause on hover/focus.

The initial experiment can use local imagery and native CSS/browser animation APIs. No animation dependency is necessary for this scope.

## Implementation scope after design approval

Likely touch points: `src/app/globals.css`, `src/app/[locale]/page.tsx`, the header and relevant section components, a small client-side decorative starfield/reveal component if needed, and PRODUCT.md / DESIGN.md to document the experiment. Add both locale messages for any new controls. Avoid global color replacements that accidentally restyle admin or legal pages.

Before calling implementation complete, check desktop and mobile in both languages, reduced motion, keyboard navigation, menu interactions, and the booking flow. Run `npm run lint`, `npm test`, and `npm run build` before any commit, as required by AGENTS.md.

## Implementation verification, 18 October 2026

- `npm run lint`: passed.
- `npm test -- --runInBand`: 44 tests passed across 9 suites. Existing admin failure-path tests print their expected error logs.
- `npm run build`: passed, including the final reduced-motion override.
- Focused existing Playwright scenarios: 6 passed, 4 platform-specific skips. Covered desktop hero actions, completed bookings on desktop and mobile, narrow-screen layout, mobile menu category arrangement, and mobile navigation. Used the existing mocked reservation endpoints, without creating real reservations.
- The initial broad browser run timed out on cold startup with two workers. Stopped that run and reran the focused scenarios with one worker and a longer timeout; all applicable focused scenarios passed. The entire browser suite was not completed.
- Additional browser inspection: English and German at 320, 390, 768, and 1440px with no horizontal overflow. All six gallery images loaded. Gallery lightbox opens above navigation and closes with Escape. Reduced motion reports `animation-name: none` for the star layer and `transform: none` for a hovered gallery image.
- Legal scope checked both through a direct visit and a client-side footer link: the Impressum page and its navigation retain the original ivory background (`rgb(253, 250, 245)`).
- Desktop and German mobile screenshots saved under `output/playwright/`. Local preview runs at http://localhost:3000/en and http://localhost:3000/de.
- No carousel added. Existing uncommitted reservation and translation work preserved. No commit or deployment performed.
