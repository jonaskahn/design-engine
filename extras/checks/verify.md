# Verify

After every build or fix, on each created or changed page or screen, with the tools at hand. List what needs a device, OS or person you lack. Never skip silently. Native target or design-only native preview: also `extras/checks/verify-native.md`.

## Tokens

Search changed code for raw colors, pixel sizes, radii, shadows, font names absent from DESIGN.md, `tokens.json` and platform system resources. Tokens changed and CLI present: `npx @google/design.md spec --rules-only`, `npx @google/design.md diff`.

## Accessibility

Run the profile's `Verification tools` (web: axe-core, Lighthouse).

## Visual

Screenshots, not just a passing build. Capture what applies:
- light / dark, high or increased contrast;
- 100% and largest text (Dynamic Type accessibility size, Android font scale 2.0, Windows text scale 225%; web 200%);
- compact / expanded (web: every device-set width; mobile size classes; narrow, wide desktop windows);
- RTL when localized;
- web text-spacing override (WCAG 1.4.12): line height 1.5, paragraph spacing 2× font size, letter spacing 0.12em, word spacing 0.16em, `!important` on every element; nothing clipped, overlapped, lost or cut;
- the profile's extra states.

Tools: Playwright `toHaveScreenshot`. `tune`: compare with Baseline captures (Layout drift). Look for: clipping, overlap, text or icons spilling from controls, broken grid alignment, wrong platform idioms, contrast failures on glass or vibrant containers, focus rings under sticky elements; empty, loading, error and partial states reachable; every flow closing.

### Responsive

Web, every device-set width; `platforms/web/responsive.md` rules and Checks apply:
- no sideways scroll, reflow floor included; tables and code blocks scroll only inside their own box;
- the screen's `## Responsive` table holds; unlisted regions don't change;
- navigation, primary action, filters reachable at every width;
- running text inside `MEASURE` at desktop large and the wide check;
- `measure.mjs --viewports`, `slop-scan.mjs --measures`: no unexplained ◐ `page-overflow`, `long-line`, `content-overflow`;
- one resize sweep (Device set): no jump, overlap or empty gap.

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

## Failure walk and manual passes

**Failure walk** in the running build, against `UX-H5`, `UX-H7`, `UX-H8`. Once; the gate's reviewers get the results:
- submit each form empty, with one invalid field, valid: focus on the first error;
- one destructive action: undo, or a confirmation as `UX-H7` asks;
- go back or away mid-task, then return (`platforms/duties/all.md` → Between screens);
- one action offline or with the server failing: the failure state says what happened, offers a retry.

**Manual passes** (report any not possible here): keyboard-only (all actions reachable, visible focus, logical order, shortcuts on sovereign desktop tools) · screen reader (VoiceOver, TalkBack, Narrator, Orca, NVDA) · 320 px reflow on web · reduced motion on.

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
- **Output:** `summary.md`, `summary.json` and `units.json` stay in the project's `.design-engine/probes/<screen>/`. Nothing goes to the user store. `review`: spec and output in a temp folder (`--out <dir>`; a `url` that is a file: absolute path), deleted after the report.
- **Template:** a page that still shows `{{placeholders}}` (a design canvas file, a mail template) is not judged. Probe a copy filled with real values.
- **Nothing rendered:** exit 3; the summary opens with **Not checked on screen**; carry that line as is into gate score and report.

## Rendered comfort

Comfort rules check what a stylesheet hides (computed padding, inherited line height, group gaps). Web: each changed page at 1280 px:

```text
node <skill-dir>/extras/scripts/measure.mjs http://localhost:3000/orders measures.json
node <skill-dir>/scripts/slop-scan.mjs <changed files> --measures measures.json
```

`measure.mjs` needs Playwright. Read ◐ findings against screenshots: contradicted, a false positive listed in Build Notes; real, fixed or recorded as an exception. Native: `extras/checks/verify-native.md` → Probe and comfort.

## Report

What was verified, with which tool; what failed and was fixed; what stays unverified, and why. **Not checked on screen** is the one wording for work nobody saw rendered: no browser, simulator or preview that loads. Run the scan; open the report with that line and why; list as manual steps what did not run: the probe's checks (states, themes, devices it would cover) and the screenshot tests. Never write "passes" or "done" for what was not seen, or report a visual pass that didn't happen.
