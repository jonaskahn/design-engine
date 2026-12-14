# Verify

After every build or fix, on each page or screen created or changed. Use the tools the environment has. List what needs a device, OS or person you don't have. Never skip silently.

## Tokens

Search the changed code for raw colors, pixel sizes, radii, shadows and font names that aren't in DESIGN.md, `tokens.json` or the platform's system resources. Tokens changed and the CLI is available: `npx @google/design.md spec --rules-only`, `npx @google/design.md diff`.

## Accessibility

Run the profile's `Verification tools` (axe-core and Lighthouse on web, XCUITest accessibility audit, Compose accessibility checks, Accessibility Insights, Accerciser, and so on).

## Visual

Render and look: screenshots, not just a passing build. Capture the matrix that applies:
- light / dark, plus high or increased contrast;
- 100% / 200% text (Dynamic Type accessibility size, Android font scale 2.0, Windows text scale);
- compact / expanded (web 320 / 768 / 1280 px; mobile size classes; narrow and wide desktop windows);
- RTL when localization is in scope;
- web text-spacing override (WCAG 1.4.12): line height 1.5, paragraph spacing 2× font size, letter spacing 0.12em, word spacing 0.16em, `!important` on every element. Nothing clipped, overlapped or lost; no control label cut;
- the profile's extra states (Apple 27: glass slider fully clear and fully tinted, Reduce Transparency, Increase Contrast).

Tools: Playwright `toHaveScreenshot`, Compose Preview screenshot tests, Paparazzi or Roborazzi, swift-snapshot-testing. In `tune`, compare with the Baseline captures (Layout drift, below).

Look for: clipping and overlap, broken grid alignment, wrong platform idioms, contrast failures on glass or vibrant containers, focus rings hidden by sticky elements, empty, loading, error and partial states actually reachable, every flow reaching closure.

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

Run `_shared/quality/gate.md` on what was built: the scanner on changed files, the screenshot tests on the captures above, the agents their triggers call for. Then compare the result with the prompt's acceptance criteria. Fix and re-check within the two-loop limit. Report what remains, with options.

## Library sync

With a library:
- every component and screen built or touched has a file, with `source`, `status` and a `## Verification` entry dated today;
- indexes match files on disk (a row without a file only as `planned` or `code only`; no file without a row);
- no library file holds a raw token value missing from DESIGN.md or differing from it (search for hex, px and font names, compare with the front matter);
- each screen's Components table matches what the code renders; each component's `Used in` lists the screen;
- pilot leftovers resolved: `settings.status` is no longer `draft`; each preview of a confirmed screen is listed as `preview:` in its screen file. Delete previews only when the user asks.

## Rendered comfort

The comfort rules check numbers a stylesheet hides: computed padding, inherited line height, gaps between groups. On a web build, render each changed page at 1280 px and collect them:

```text
node <skill-dir>/scripts/measure.mjs http://localhost:3000/orders measures.json
node <skill-dir>/scripts/slop-scan.mjs <changed files> --measures measures.json
```

`measure.mjs` needs Playwright. Read the ◐ findings against the screenshots: a finding the capture contradicts is noted as a false positive for the evals; a real one is fixed or recorded as an exception. Native targets skip this: their comfort comes from platform density metrics.

## Report

What was verified, with which tool; what failed and was fixed; what remains unverified, and why.
