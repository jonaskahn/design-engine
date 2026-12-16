# Ant Design
Lesson: dense enterprise forms, one blue
Fit: enterprise, admin, dashboard, data entry · Poor fit: marketing, consumer mobile, editorial
Register: dense · Theme: both (dark and compact are algorithms over the same seeds)
Source: https://ant.design/ ; `antd` 6.7.4 on npm, MIT (published) · Verified: 2026-12-16
Colour, light: seeds (published): primary `#1677ff` · success `#52c41a` · warning `#faad14` · error `#ff4d4f` · info `#1677ff`. Derived: layout canvas `#f5f5f5` · container `#ffffff` · border `#d9d9d9` · divider `#f0f0f0` · text black at 88%, secondary 65%, tertiary 45%
Colour, dark: same seeds run through the dark algorithm; canvas and containers step up from near-black, text white at 85%
Type: the platform system stack, 14px base (published); CJK falls back to PingFang SC and Microsoft YaHei. Tabular figures in tables.
Shape: radius 6 base, 4 small, 8 large; control height 32 (24 small, 40 large); 4px size unit (published)
Depth: borders first; shadows only on popovers, dropdowns and modals
Motion: 0.1s, 0.2s and 0.3s steps; ease-out-circ `cubic-bezier(0.08, 0.82, 0.17, 1)` for entrances (published)
Signature: seeds derive every shade; dense tables with filters and pagination; left-labelled forms
Do: change seeds, not derived values · compact algorithm for dense screens · one primary button per region
Don't: hand-pick 10-step shades · stack shadows on cards · default blue when the product has a brand colour
Slop overlap: default `#1677ff` with untouched components reads as a template; set the seed to the product's own colour
Licensing: MIT.
