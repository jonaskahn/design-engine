# Pinterest Gestalt
Lesson: image-first discovery
Fit: commerce, mobile · Poor fit: data dashboards, text-heavy docs, B2B tooling
Register: vivid · Theme: both
Source: https://gestalt.pinterest.systems ; `gestalt-design-tokens` 177.0.12 on npm, classic theme (published) · Verified: 2026-12-16
Colour, light: canvas `#ffffff` · ink `#111111` · subtle text and default border `#767676` · secondary button `#e9e9e9` · primary `#e60023`; a 12-colour data-viz palette in the tokens file
Colour, dark: canvas `#111111` · floating surfaces `#2b2b2b` · ink `#ffffff` · subtle text `#a5a5a5` · border `#cdcdcd` · secondary fill `#767676` · primary `#e60023` · link `#45a3fe`
Type: Pin Sans (proprietary) on pinterest.com; published tokens use the system stack. Open fallback: the system UI stack.
Shape: rounding scale 0–32 in 4px steps (published); buttons and pin cards at 16, modals and large pins at 32 (official guidance); 8px masonry gutters; icons on a 24px grid, stroke ≥ 2.5px
Depth: none on pins; image edges do the work
Motion: quick; save, zoom to close-up
Signature: column masonry with mixed aspect ratios; save button over the image on hover and focus; grey secondary buttons; close-up transition from grid to pin
Do: let images set the colour · one red action per view · keep gutters tight and even
Don't: masonry for same-ratio content · red on large fills · text-heavy cards
Slop overlap: masonry is the reflex "inspiration gallery"; use it only when aspect ratios truly vary
Licensing: Pin Sans is proprietary.
Conflicts: the older snapshot held ink `#211922`, muted `#62625b`, sand button `#e5e5e0` (observed live, warmer than the tokens).
