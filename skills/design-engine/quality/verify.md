# Verify

Contents: Tokens · Accessibility · Visual (Responsive, Preview frames) · Layout drift · Motion · Failure walk and manual passes · Gate · Library sync · Probe · Rendered comfort · Report

After every build or fix, on each page or screen created or changed. Use the tools the environment has. List what needs a device, OS or person you don't have. Never skip silently.

## Tokens

Search the changed code for raw colors, pixel sizes, radii, shadows and font names that aren't in DESIGN.md, `tokens.json` or the platform's system resources. Tokens changed and the CLI is available: `npx @google/design.md spec --rules-only`, `npx @google/design.md diff`.

## Accessibility

Run the profile's `Verification tools` (axe-core and Lighthouse on web, XCUITest accessibility audit, Compose accessibility checks, Accessibility Insights, Accerciser, and so on).

## Visual

Render and look: screenshots, not just a passing build. Capture the matrix that applies:
- light / dark, plus high or increased contrast;
- 100% / 200% text (Dynamic Type accessibility size, Android font scale 2.0, Windows text scale);
- compact / expanded (web: every width of the device set, `apps/web/responsive.md` → Device set; mobile size classes; narrow and wide desktop windows);
- RTL when localization is in scope;
- web text-spacing override (WCAG 1.4.12): line height 1.5, paragraph spacing 2× font size, letter spacing 0.12em, word spacing 0.16em, `!important` on every element. Nothing clipped, overlapped or lost; no control label cut;
- the profile's extra states (Apple 27: glass slider fully clear and fully tinted, Reduce Transparency, Increase Contrast).

Tools: Playwright `toHaveScreenshot`, Compose Preview screenshot tests, Paparazzi or Roborazzi, swift-snapshot-testing. In `tune`, compare with the Baseline captures (Layout drift, below).

Look for: clipping and overlap, text or icons spilling out of their control, broken grid alignment, wrong platform idioms, contrast failures on glass or vibrant containers, focus rings hidden by sticky elements, empty, loading, error and partial states actually reachable, every flow reaching closure.

### Responsive

Web, at every width of the device set (`apps/web/responsive.md`):
- no sideways scroll at any width, the reflow floor included; a table or code block scrolls inside its own box only;
- the screen's `## Responsive` table holds: each region does what its cell says, and regions not in the table don't change;
- navigation, the primary action and the filters stay reachable at every width; nothing only on hover;
- running text stays inside the `MEASURE` range at desktop large and the wide check; spare width goes to structure;
- `measure.mjs --viewports` and `slop-scan.mjs --measures`: no ◐ `page-overflow`, `long-line` or `content-overflow` left unexplained;
- one resize sweep from 320 to 2560 px: no jump, overlap or empty gap between the device set's widths.

### Preview frames

A design-only preview that draws a phone or tablet (`apps/mobile/devices.md`):
- the device is named, and screen size, safe areas, status bar, cutout, bottom indicator and display corners match its row or carry "approximate frame";
- each OS shows only its own system parts and glyphs (`craft/icons.md` → Previews);
- no control, label or tap target sits under the status bar, cutout, home indicator or gesture handle;
- every part looks native on its platform unless the user chose otherwise (`platforms/multi-target.md` → Native by default);
- controls match `platforms/<platform>.md` → Control metrics; facts marked ◌ are listed in Build Notes → Unchecked facts (`core/rules.md` → Origin tags).

## Layout drift

`tune`, and every fix on an existing screen. `modes/tune.md` → Baseline captured the screens the change can reach before the edit. After the build:

- the same screens, widths and themes; live data (times, counts, avatars) masked in both captures;
- web: measure the regions before and after, then diff them:

```text
node <skill-dir>/scripts/measure.mjs http://localhost:3000/orders before.json --regions --scope '[data-region=usage]'
node <skill-dir>/scripts/measure.mjs http://localhost:3000/orders after.json --regions --scope '[data-region=usage]'
node <skill-dir>/scripts/slop-scan.mjs <changed files> --measures after.json --baseline before.json
```

  `--scope` names the part being changed. Regions inside it may change. Regions holding it may grow in height, never in width. ◐ `layout-drift` lists every other region that moved or resized past the `DRIFT` table. `off-scale-breakpoint` flags media queries outside `settings.breakpoints`;
- native: diff the snapshot tests of the Baseline screens. No region dump;
- design-only: set the preview beside the sibling screen's capture: same shell, container and template.

A real drift is fixed, or the boundary is widened with the user's yes. A drift the captures contradict is noted as a false positive for the evals. Delete the temp captures after the report.

## Motion

- Slow motion down (Simulator Slow Animations, Android animator scale 5×, DevTools Animations at 10%). Watch each Motion Map moment: starts from its cause, follows its pattern, settles without jank.
- Interrupt each transition mid-flight (tap back, drag again, click twice): it retargets, never queues or freezes input.
- Reduced motion or animations off on each platform: spatial motion becomes a crossfade or instant change, state feedback still shows, nothing left at `opacity: 0`.
- Web: Lighthouse CLS near 0 during transitions; only `transform` and `opacity` animate.
- Feedback timing (`UX-H6`): throttle the network (DevTools Slow 4G, Network Link Conditioner, emulator delay). Pressed state at once, pending by 1 s, progress and cancel past 10 s.
- Eye comfort: at most three flashes a second, no bright flash in dark themes, nothing moves inside text being read, auto-motion over 5 s can pause.

## Failure walk and manual passes

**Failure walk** (`UX-H5`, `UX-H7`, `UX-H8`), in the running build:
- submit each form once empty, once with one invalid field, once valid: errors next to fields, saying how to fix, values kept, focus on the first error;
- run one destructive action: undo works, or the confirmation names the object and Cancel is default;
- go back or away mid-task: data survives, a draft is kept, or the user is warned;
- one action offline or with the server failing: the failure state says what happened and offers a retry.

**Manual passes** (report when not possible here): keyboard-only (every action reachable, visible focus, logical order, shortcuts on sovereign desktop tools) · screen reader (VoiceOver, TalkBack, Narrator, Orca, NVDA) · 320 px reflow on web · reduced motion on.

## Gate

Run `quality/gate.md` on what was built: the scanner on changed files, the screenshot tests on the captures above, the reviewers their triggers call for. Then compare the result with the prompt's acceptance criteria. Fix and re-check by `quality/gate.md` → Fix loop.

## Library sync

With a library:
- every component and screen built or touched has a file, with `source`, `status` and a `## Verification` entry dated today;
- indexes match files on disk (a row without a file only as `planned` or `code only`; no file without a row);
- no library file holds a raw token value missing from DESIGN.md or differing from it (search for hex, px and font names, compare with the front matter);
- each screen's Components table matches what the code renders; each component's `Used in` lists the screen;
- web: the component sheet is in step: `node <skill-dir>/scripts/sheet-check.mjs <library>/previews/components.html --design DESIGN.md --surface <surface>` shows no Hard finding (`apps/web/component-sheet.md` → Keep in step);
- pilot leftovers resolved: `settings.status` is no longer `draft`; each preview of a confirmed screen is listed as `preview:` in its screen file. Delete screen previews only when the user asks; direction and palette previews go after the pick unless kept (`direction/direction.md`).

## Probe

The probe checks the rendered screen, not the source (`core/build.md` → Screen is the truth). Write one spec per app from `templates/probe-spec.md` and keep it at `.design-engine/probes/<app>.probe.mjs`, next to its summary.

- **What it covers:** every changed screen, in every state it can reach (default, pressed, selected, disabled, empty, loading, error, toast open, sheet open, menu open), every shipped theme (light, dark, high contrast where offered) and every device frame in the spec. A state the screen can't show goes under `noStates` with a reason, so the summary says it was skipped on purpose.
- **Checks:** inset and balance, fit and overflow, target, contrast, consistency, floating items, cascade (`scripts/probe/README.md` → Checks). Numbers come from the scanner tables and `platforms/<platform>.tokens.json` (its `part` group); an unconfirmed value is reported Soft with that note, never Hard.
- **Run:**

```text
node .design-engine/probes/<app>.probe.mjs
node <skill-dir>/scripts/probe/run.mjs --records records.json
```

- **Native:** the probe renders the HTML preview of a native screen at its device frame. A native runner (XCUITest, Compose test) may write records in the probe's format, and `--records` checks them; say they are only as true as the runner that wrote them.
- **Output:** `summary.md` and `summary.json` stay in `.design-engine/probes/<app>/`; raw records are deleted unless `--keep-raw`. Only the summary goes into `~/.design-engine` (`library/user-store.md`).
- **Nothing rendered** (no Playwright, no browser, no preview that loads): exit 3, and the summary opens with **Not checked on screen**. Carry that line into the gate score and the report as it is (Report below).

## Rendered comfort

The comfort rules check numbers a stylesheet hides: computed padding, inherited line height, gaps between groups. On a web build, render each changed page at 1280 px and collect them:

```text
node <skill-dir>/scripts/measure.mjs http://localhost:3000/orders measures.json
node <skill-dir>/scripts/slop-scan.mjs <changed files> --measures measures.json
```

An HTML preview of a native screen renders at its device's width, with the platform, so targets and overflow are judged by that platform's numbers:

```text
node <skill-dir>/scripts/measure.mjs preview.html measures.json --width 402
node <skill-dir>/scripts/slop-scan.mjs preview.html --measures measures.json --platform ios
```

`measure.mjs` needs Playwright. Read the ◐ findings against the screenshots: a finding the capture contradicts is noted as a false positive for the evals; a real one is fixed or recorded as an exception. Native builds check comfort with the probe on their HTML preview or on records from a native runner (Probe above), not on trust in the platform controls.

## Report

What was verified, with which tool; what failed and was fixed; what remains unverified, and why.

**Not checked on screen** is the one wording for work nobody saw rendered (`core/build.md` → Screen is the truth). No browser, simulator or preview that loads: run the scan, then open the report with **Not checked on screen** and say why. List what did not run as manual steps: the probe's checks, with the states, themes and devices it would have covered, and the screenshot tests. Never write "passes" or "done" for a screen nobody saw rendered. Never report a visual pass that didn't happen.
