# Supplied Jilebi design

Implemented from the image `Jilebi_ A Little India, A Lot of Soul.png`, supplied on 18 October 2026. Existing restaurant copy, pricing, availability rules, bilingual behavior, and portfolio disclosure remain authoritative. The picture supplies visual direction rather than new business claims.

The homepage uses the existing cosmic theme, `src/app/reference.css`, and the measured composition in `src/app/fidelity.css`. Desktop dimensions scale from the 724px reference width. Below 900px the existing responsive layout stacks the sections and retains normal touch targets. German remains the default locale; `/en` matches the language of the supplied design. The gallery lightbox renders through a portal to keep it above the sticky navigation.

## Exact reference artwork

The active photos and decorative backdrops are WebP assets under `public/reference/`, extracted from the user's original 724 × 2172 PNG. `scripts/extract-reference-assets.mjs` reproduces them when passed that source image. It crops the food and room photographs, masks the original photo captions so translated HTML can replace them, and removes all text, photography, and form controls from the decorative backdrops. Navy beneath the removed content is reconstructed from nearby dark blue pixels. All headings, copy, menu categories, prices, gallery buttons, and booking controls remain real HTML.

The supplied artwork is available only at its original screenshot resolution. Enlarging the page also enlarges those photographic crops. Existing business facts and real availability remain authoritative, so prices, dates, selected times, and confirmation wording can differ from the illustrative reference. The booking surface retains tomorrow-only booking guidance, fixed-sitting guidance, loading/error states, and a disabled Continue button until a real time is selected.

Screenshots and comparison artifacts are saved under `output/playwright/reference-match/`. The resize regression at the new 900px navigation breakpoint has a dedicated unit test.

## Previous generated hero photograph (retained, no longer active)

- Tool: built-in ImageGen, no API/CLI fallback.
- Project asset: `public/gallery/butter-chicken-evening.webp` (1440px, WebP quality 86).
- Original: `C:/Users/revat/.codex/generated_images/01a1506f-4219-7193-b174-43cb40eff08e/exec-8bc1a007-c369-4a47-be04-e8e49423f228.png`.
- Prompt: Create a photorealistic restaurant food photograph, landscape 4:3. A large dark hammered bronze Indian karahi with handles containing orange creamy butter chicken, fresh green coriander and cream swirls, visible gentle rising steam. Close low three-quarter view. Butter chicken dominates lower two thirds. Warm golden candlelit restaurant bokeh in background, very dark brown backdrop, naan flatbread behind on upper right and lower left, small bronze bowl of chickpea curry at far lower right, richly atmospheric and appetizing. Entire image is only photography, no text, graphics, borders, watermark, website or collage. This is a new photograph for the Jilebi restaurant website hero.
