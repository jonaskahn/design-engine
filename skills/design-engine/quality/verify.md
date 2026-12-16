# Verify

Contents: Tokens · Accessibility · Visual (Responsive, Preview frames) · Layout drift · Motion · Failure walk and manual passes · Gate · Library sync · Probe · Rendered comfort · Report

After every build or fix, on each created or changed page or screen, with the tools at hand. List what needs a device, OS or person you lack. Never skip silently.

## Tokens

Search changed code for raw colors, pixel sizes, radii, shadows, font names absent from DESIGN.md, `tokens.json` and platform system resources. Tokens changed and CLI present: `npx @google/design.md spec --rules-only`, `npx @google/design.md diff`.

## Accessibility

Run the profile's `Verification tools` (web: axe-core, Lighthouse).

## Visual

Screenshots, not just a passing build. Capture what applies:
- light / dark, high or increased contrast;
- 100% / 200% text (Dynamic Type accessibility size, Android font scale 2.0, Windows text scale);
- compact / expanded (web: every device-set width; mobile size classes; narrow, wide desktop windows);
- RTL when localized;
- web text-spacing override (WCAG 1.4.12): line height 1.5, paragraph spacing 2× font size, letter spacing 0.12em, word spacing 0.16em, `!important` on every element; nothing clipped, overlapped, lost or cut;
- the profile's extra states (Apple 27: glass slider fully clear and fully tinted, Reduce Transparency, Increase Contrast).

Tools: Playwright `toHaveScreenshot`, Compose Preview screenshot tests, Paparazzi or Roborazzi, swift-snapshot-testing. `tune`: compare with Baseline captures (Layout drift).

Look for: clipping, overlap, text or icons spilling from controls, broken grid alignment, wrong platform idioms, contrast failures on glass or vibrant containers, focus rings under sticky elements; empty, loading, error and partial states reachable; every flow closing.

### Responsive

Web, every device-set width; `apps/web/responsive.md` rules and Checks apply:
- no sideways scroll, reflow floor included; tables and code blocks scroll only inside their own box;
- the screen's `## Responsive` table holds; unlisted regions don't change;
- navigation, primary action, filters reachable at every width;
- running text inside `MEASURE` at desktop large and the wide check;
- `measure.mjs --viewports`, `slop-scan.mjs --measures`: no unexplained ◐ `page-overflow`, `long-line`, `content-overflow`;
- one resize sweep (Device set): no jump, overlap or empty gap.

### Preview frames

A design-only phone or tablet preview meets `apps/mobile/devices.md` → Geometry (fields from the device row, or "approximate frame"; system glyphs: `craft/icons.md` → Previews). Every part native unless the user chose otherwise (`platforms/multi-target.md` → Native by default). Controls match `platforms/<platform>.md` → Control metrics; ◌ facts go to Build Notes → Unchecked facts (`core/rules.md` → Origin tags).

## Layout drift

`tune` and every fix on an existing screen, against `modes/tune.md` → Baseline. After the build:

- same screens, widths, themes; live data (times, counts, avatars) masked;
- web: diff regions before and after:

```text
node <skill-dir>/scripts/measure.mjs http://localhost:3000/orders before.json --regions --scope '[data-region=usage]'
# after the build: the same with after.json
node <skill-dir>/scripts/slop-scan.mjs <changed files> --measures after.json --baseline before.json
```

  `--scope` is the changed part: regions inside may change; regions holding it may grow in height, never width. ◐ `layout-drift` lists other regions moved or resized past the `DRIFT` table; `off-scale-breakpoint` flags media queries outside `settings.breakpoints`;
- native: diff the Baseline screens' snapshot tests, no region dump;
- design-only: beside the sibling screen's capture: same shell, container, template.

Real drift: fix, or widen the boundary with the user's yes. Contradicted by the captures: a false positive for the evals.

## Motion

Check against `craft/motion.md` → Eye comfort:
- Slow motion (Simulator Slow Animations, Android animator scale 5×, DevTools Animations at 10%): each Motion Map moment starts from its cause, follows its pattern, settles without jank.
- Interrupt transitions mid-flight (tap back, drag again, click twice): they retarget, never queue or freeze input.
- Reduced motion or animations off, per platform: nothing left at `opacity: 0`.
- Web: Lighthouse CLS near 0 in transitions; only `transform` and `opacity` animate.
- Feedback timing: throttle the network (DevTools Slow 4G, Network Link Conditioner, emulator delay); pressed, pending, progress and cancel meet `UX-H6`.

## Failure walk and manual passes

**Failure walk** in the running build, against `UX-H5`, `UX-H7`, `UX-H8`:
- submit each form empty, with one invalid field, valid: focus on the first error;
- one destructive action: undo, or a confirmation naming the object with Cancel default;
- go back or away mid-task;
- one action offline or with the server failing: the failure state says what happened, offers a retry.

**Manual passes** (report any not possible here): keyboard-only (all actions reachable, visible focus, logical order, shortcuts on sovereign desktop tools) · screen reader (VoiceOver, TalkBack, Narrator, Orca, NVDA) · 320 px reflow on web · reduced motion on.

## Gate

Run `quality/gate.md` on the build, then check the prompt's acceptance criteria; fix by its Fix loop.

## Library sync

With a library (`library/library.md` → Sync rules):
- each built or touched component and screen has a file with `source`, `status`, and a `## Verification` entry dated today;
- indexes match files on disk; no raw token value in library files (grep hex, px, font names against the front matter);
- each screen's Components table matches the rendered code; each component's `Used in` lists the screen;
- web: `sheet-check.mjs` on the component sheet shows no Hard finding (`apps/web/component-sheet.md` → Keep in step);
- pilot leftovers: `settings.status` not `draft`; each confirmed screen's preview listed as `preview:` in its file. Delete screen previews only when the user asks; direction and palette previews go after the pick unless kept (`direction/direction.md`).

## Probe

Checks the rendered screen, not the source (`core/rules.md` → Screen is the truth). Kit, exit codes, raw records: `scripts/probe/README.md`. One spec per app from `templates/probe-spec.md`, at `.design-engine/probes/<app>.probe.mjs`.

- **Covers:** every changed screen in every reachable state, shipped theme and spec device frame. A state the screen can't show goes in `noStates` with a reason, so the summary shows it skipped on purpose.
- **Checks:** `scripts/probe/README.md` → Checks, with the `part` group of `platforms/<platform>.tokens.json`. An unconfirmed value is reported Soft with that note, never Hard.
- **Native:** the HTML preview at its device frame, or a native runner's records (XCUITest, Compose test) via `run.mjs --records`, only as true as that runner.
- **Output:** `summary.md` and `summary.json` stay; only the summary enters `~/.design-engine` (`library/user-store.md`).
- **Nothing rendered:** exit 3; the summary opens with **Not checked on screen**; carry that line as is into gate score and report.

## Rendered comfort

Comfort rules check what a stylesheet hides (computed padding, inherited line height, group gaps). Web: each changed page at 1280 px:

```text
node <skill-dir>/scripts/measure.mjs http://localhost:3000/orders measures.json
node <skill-dir>/scripts/slop-scan.mjs <changed files> --measures measures.json
# native HTML preview: device width and platform, so targets and overflow use its numbers
node <skill-dir>/scripts/measure.mjs preview.html measures.json --width 402
node <skill-dir>/scripts/slop-scan.mjs preview.html --measures measures.json --platform ios
```

`measure.mjs` needs Playwright. Read ◐ findings against screenshots: contradicted, a false positive for the evals; real, fixed or recorded as an exception. Native builds check comfort with the probe, not on trust in platform controls.

## Report

What was verified, with which tool; what failed and was fixed; what stays unverified, and why.

**Not checked on screen** is the one wording for work nobody saw rendered (`core/rules.md` → Screen is the truth): no browser, simulator or preview that loads. Run the scan; open the report with that line and why; list as manual steps what did not run: the probe's checks (states, themes, devices it would cover) and the screenshot tests. Never write "passes" or "done" for it, or report a visual pass that didn't happen.
