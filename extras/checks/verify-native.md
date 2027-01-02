# Verify: native targets

Loaded with `extras/checks/verify.md` only for a native target or a design-only native preview.

## Visual

- Extra states from the profile (Apple 27: glass slider fully clear and fully tinted, Reduce Transparency, Increase Contrast).
- Tools, settings matrix and tree dumps per platform: `extras/checks/capture-native.md`.

## Preview frames

A design-only phone or tablet preview meets `platforms/device-frames.md` → Geometry (fields from the device row, or "approximate frame"; system glyphs: `platforms/device-frames.md` → Glyphs and fonts). Every part native unless the user chose otherwise (`platforms/multi-target.md` → Native by default). Controls match `platforms/<platform>/look.md` → Control metrics; ◌ facts go to Build Notes → Unchecked facts (`rules/base.md` → Origin tags).

## Probe and comfort

- Probe: the HTML preview at its device frame, or a native runner's records (XCUITest, Compose test) via `run.mjs --records`, only as true as that runner. Records come from tree dumps (`extras/checks/capture-native.md`); pixels never give target size.
- Comfort on the HTML preview, at device width and platform, so targets and overflow use its numbers:

```text
node <skill-dir>/extras/scripts/measure.mjs preview.html measures.json --width 402
node <skill-dir>/scripts/slop-scan.mjs preview.html --measures measures.json --platform ios
```

- Native builds: check comfort with the probe, not on trust in platform controls.
