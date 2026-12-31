# Verify

After every build or fix, on each created or changed page or screen, with the tools at hand. List what needs a device, OS or person you lack. Never skip silently. Native target or design-only native preview: also `extras/checks/verify-native.md`.

## Tokens

Tokens changed and CLI present: `npx --no-install @google/design.md spec --rules-only`, `npx --no-install @google/design.md diff`.

## Accessibility

Run the profile's `Verification tools` (web: axe-core, Lighthouse). When the project has axe-core, the probe runs it in every state it reaches, so also with menus and dialogs open: don't run it apart. Its results are data; `rules/base.md` → Tiers decides what counts. The summary says `axe: not installed`: report that, never install it unasked. axe can't see the order of focus or whether focus is visible: the keyboard pass below stays.

## Visual

Screenshots, not just a passing build. Capture what applies:
- light / dark, high or increased contrast;
- 100% and largest text (Dynamic Type accessibility size, Android font scale 2.0, Windows text scale 225%; web 200%, which the probe also runs at 320 px);
- compact / expanded (web: every device-set width; mobile size classes; narrow, wide desktop windows);
- RTL when localized;
- web text-spacing override with the values of `platforms/duties/web.md` (text settings row), `!important` on every element; nothing clipped, overlapped, lost or cut;
- the profile's extra states.

Tools: Playwright `toHaveScreenshot`. `tune`: compare with Baseline captures (Layout drift). Look for: clipping, overlap, text or icons spilling from controls, broken grid alignment, wrong platform idioms, contrast failures on glass or vibrant containers, focus rings under sticky elements; empty, loading, error and partial states reachable; every flow closing.

### Responsive

Web: `platforms/web/responsive.md` → Checks, at every device-set width. Measured: `measure.mjs <page> --viewports` records sideways scroll, line length and overflow per width; `slop-scan.mjs --measures` then shows no unexplained ◐ `page-overflow`, `long-line`, `content-overflow`.

### First view

A screen with a comparison (`direction/first-view.md`) or a page (`rules/website-tells.md` → First view of a page), web: eight facts for laptop (1280 × 720) and phone, beside the look check, never in its place.

```text
node <skill-dir>/extras/scripts/measure.mjs http://localhost:3000/requests first.json --first-view --lead '.days-left' --idea '.who-stays'
```

It prints the headline against the largest section heading, the filled buttons with their words, how many screens long the page is, the size of the deciding value against normal text, whether value and special idea are whole in the first view, the biggest empty piece in a panel, and each strong color with its share. They are facts, not a grade: more color is not better, and nobody designs for the number. A value under `LEAD.times`, a page headline under `LEAD.headline`, a second filled button, an idea out of view or a piece over `LEAD.empty` is a reason to look at that place; what you see decides. A chosen tab or chip can look like a button: read its words. Name the job of each color yourself, the script can't know it.

### Preview frames

Design-only phone or tablet preview: `extras/checks/verify-native.md` → Preview frames.

## Layout drift

`tune` and every fix on an existing screen: `extras/checks/layout-drift.md`.

## Motion

Check against `elements/motion.md` → Eye comfort:
- Slow motion (Simulator Slow Animations, Android animator scale 5×, DevTools Animations at 10%): each Motion Map moment starts from its cause, follows its pattern, settles without jank.
- Interrupt mid-flight (tap back, drag again, click twice): transitions retarget, never queue or freeze input.
- Reduced motion or animations off, per platform: nothing left at `opacity: 0`.
- Web: Lighthouse CLS near 0 in transitions; only `transform` and `opacity` animate.
- Feedback timing: throttle the network (DevTools Slow 4G, Network Link Conditioner, emulator delay); pressed, pending, progress and cancel meet `UX-H6`.

## Manual passes

The failure walk comes first (`checks/quick-check.md` → Failure walk); the gate's reviewers get its results. Then, reporting any not possible here: keyboard-only (all actions reachable, visible focus, logical order, shortcuts on sovereign desktop tools) · screen reader (VoiceOver, TalkBack, Narrator, Orca, NVDA) · 320 px reflow on web · reduced motion on.

## Gate

Run `extras/checks/gate.md` on the build, then check the prompt's acceptance criteria; fix by its Fix loop.

## Library sync

With a library (`extras/delivery/library.md` → Sync rules):
- each built or touched component and screen has a file with `source`, `status`, and a `## Verification` entry dated today;
- indexes match files on disk; no raw token value in library files (grep hex, px, font names against the front matter);
- each screen's Components table matches the rendered code; each component's `Used in` lists the screen;
- web: `sheet-check.mjs` on the component sheet shows no Hard finding (`extras/elements/component-sheet.md` → Keep in step);
- pilot leftovers: `settings.status` not `draft`; each confirmed screen's preview listed as `preview:` in its file. Delete screen previews only when the user asks; direction and palette previews go after the pick unless kept (`direction/pick.md`).

## Probe

Checks the rendered screen, not the source (`rules/build.md` → Screen is the truth). Kit, exit codes, raw records: `extras/scripts/probe/README.md`. One spec per screen or preview page from `extras/delivery/templates/probe-spec.md`, at `.design-engine/probes/<screen>.probe.mjs`.

- **Covers:** every changed screen in every reachable state, shipped theme and spec device frame. A state the screen can't show goes in `noStates` with a reason, so the summary shows it skipped on purpose.
- **Checks:** `extras/scripts/probe/README.md` → Checks, with the `part` group of `extras/platforms/<platform>/tokens.json`. An unconfirmed value is reported Soft with that note, never Hard.
- **Native:** `extras/checks/verify-native.md` → Probe and comfort.
- **Ask first:** the first time, before writing into the project: "May I keep the screen checks in `.design-engine/`, so they can run again? **Recommended: yes** for a project you keep." On a yes, also offer the line for `.gitignore`. No, no answer or unattended: spec and output go in a temp folder (`--out <dir>`), deleted after the report. A folder that already exists is the yes.
- **Text on a picture:** a ◐ names the hardest word and its ratio. Look there; hard to read: a contrast finding (`rules/base.md` → Floors). The crop moves the picture, so look at every theme and width.
- **Not measured:** video, moving grounds and the rest the probe lists with a reason. Look at each one in the capture, word by word. Never report it as passed; still open: say "not measured" in the report.
- **Output:** `summary.md`, `summary.json` and `units.json` stay in the project's `.design-engine/probes/<screen>/`. Nothing goes to the user store. `review`: spec and output in a temp folder (`--out <dir>`; a `url` that is a file: absolute path), deleted after the report.
- **Template:** a page that still shows `{{placeholders}}` (a design canvas file, a mail template) is not judged. Probe a copy filled with real values.
- **Nothing rendered, or another screen** (its proof is missing, blank, sign-in, wrong address or theme): exit 3; the summary opens with **Not checked on screen**; carry that line as is into gate score and report.

## Rendered comfort

Comfort rules check what a stylesheet hides (computed padding, inherited line height, group gaps). Web: each changed page at 1280 px:

```text
node <skill-dir>/extras/scripts/measure.mjs http://localhost:3000/orders measures.json
node <skill-dir>/scripts/slop-scan.mjs <changed files> --measures measures.json
```

`measure.mjs` needs Playwright. Read ◐ findings against screenshots: contradicted, a false positive listed in Build Notes; real, fixed or recorded as an exception. Native: `extras/checks/verify-native.md` → Probe and comfort.

## Report

`checks/quick-check.md` → Report. Nothing rendered: the manual steps also list the probe's checks (states, themes, devices it would cover).
