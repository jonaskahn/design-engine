# Page and Screen Verification

Run after every build or fix, on each page or screen that was created or changed. Use whatever tools the environment has; list anything that needs a device, OS, or person you don't have, instead of skipping it silently.

## 1. Token conformance

Search the changed code for raw colors, pixel sizes, radii, shadows, and font names that are not in DESIGN.md / tokens.json or the platform's system resources. When tokens changed, validate DESIGN.md (`npx @google/design.md spec --rules-only`, `npx @google/design.md diff`) if the CLI is available.

## 2. Automated accessibility

| platform | tools |
|---|---|
| Web | axe-core (Playwright or jest-axe), Lighthouse accessibility + performance |
| iOS / iPadOS / macOS | `XCUIApplication().performAccessibilityAudit()` in XCUITests, Xcode Accessibility Inspector |
| Android | Compose UI tests with accessibility checks, Espresso `AccessibilityChecks`, Accessibility Scanner |
| Windows | Accessibility Insights for Windows (FastPass), UI Automation tree |
| GNOME / KDE | Accerciser (AT-SPI tree), GTK Inspector / GammaRay |

## 3. Visual check

Render and look at the result — screenshots, not just a passing build. Capture the matrix that applies:

- light / dark (+ high or increased contrast);
- 100% / 200% text (Dynamic Type accessibility size, Android font scale 2.0, Windows text scale);
- compact / expanded (web 320 / 768 / 1280 px; mobile size classes; narrow / wide desktop windows);
- RTL when localization is in scope;
- text-spacing override (web, WCAG 1.4.12): inject line height 1.5, paragraph spacing 2× the font size, letter spacing 0.12em, and word spacing 0.16em with `!important` on every element, then check that nothing is clipped, overlapped, or lost, and no control label is cut off (the numbers are the standard's own);
- Apple 27: glass slider fully clear and fully tinted, Reduce Transparency, Increase Contrast.

Tools: Playwright `toHaveScreenshot`, Compose Preview screenshot tests, Paparazzi / Roborazzi, swift-snapshot-testing. In `fix-part` mode compare before/after to confirm nothing outside the scope changed.

Look for: clipping and overlap, broken alignment to the grid, wrong platform idioms, contrast failures on glass or vibrant containers, focus rings hidden by sticky elements, empty/loading/error/partial states actually reachable, and every flow reaching its closure state.

## 4. Motion check

- Slow motion down (Simulator › Debug › Slow Animations, Android animator scale 5×, the DevTools Animations panel at 10%) and watch each Motion Map moment: it starts from its cause, follows the chosen pattern, and settles without jank.
- Interrupt each transition mid-flight (tap back, drag again, click twice): it retargets instead of queueing or freezing input.
- Turn reduced motion / animations off on each platform: spatial motion becomes a crossfade or an instant change, state feedback still shows, and nothing is left at `opacity: 0`.
- Web: Lighthouse CLS stays near 0 during transitions; only `transform` and `opacity` animate (DevTools Performance shows no layout or paint storms).
- Feedback timing (`UX-H6`): throttle the network (DevTools Slow 4G, Network Link Conditioner, Android emulator network delay) and run each async action. A pressed state shows at once, a pending state appears by 1 s, and anything past 10 s shows progress and a way to cancel.
- Eye comfort: no more than three flashes a second, no bright flash in a dark theme, nothing moves inside text being read, and auto-motion longer than 5 s can be paused.

## 5. Failure walk and manual passes

**Failure walk** (`UX-H5`, `UX-H7`, `UX-H8`), in the running build:

- submit each form once empty, once with one invalid field, and once valid: errors sit next to their fields, say how to fix, keep every value, and focus moves to the first one;
- run one destructive action: undo works, or the confirmation names the object and Cancel is the default;
- go back or navigate away mid-task: entered data survives, or a draft is kept, or the user is warned;
- take one action offline or with the server failing: the failure state says what happened and offers a retry.

**Manual passes** (report if not possible here): keyboard-only (every action reachable, visible focus, logical order, shortcuts on sovereign desktop tools per the posture) · screen reader (VoiceOver, TalkBack, Narrator, Orca, NVDA) · 320 px reflow on web · reduced motion on.

## 6. Slop gate and design review

Run the slop gate ([slop-gate.md](slop-gate.md)) on what was actually built: the scanner on the changed files, then the screenshot tests on the captures from §3, plus the review agents their triggers call for ([review-agents.md](review-agents.md) → When each runs). Then compare the result against the Final Prompt's acceptance criteria. Fix and re-check, within the gate's two-loop limit; whatever remains is reported with options.

## 7. Library sync

When the project has a library (`design-library.md`):

- every component and screen built or touched has a file, with `source`, `status`, and a `## Verification` entry dated today;
- the DESIGN.md Components and Screens indexes match the files on disk (a row with no file only as `planned` or `code only`, and no file without a row);
- no library file contains a raw token value that is missing from DESIGN.md or differs from it (search the library for hex values, px values, and font names, and compare them against the front matter);
- each screen file's Components table matches the components the code actually renders, and each component's `Used in` list includes the screen;
- pilot leftovers are resolved: the DESIGN.md status is no longer `draft`, and each preview of a confirmed screen is listed as `preview:` in its screen file. Delete previews only when the user asks.

## 8. Rendered comfort measures

The comfort rules (`comfort.md`) check numbers a stylesheet hides: computed padding, inherited line height, the gap between groups. On a web build, render the changed page at 1280 px and collect them:

```text
node <skill-dir>/scripts/measure.mjs http://localhost:3000/orders measures.json
node <skill-dir>/scripts/slop-scan.mjs <changed files> --measures measures.json
```

`measure.mjs` needs Playwright, which the checks above already use; the scanner needs nothing. Run it once per changed page. The calibrating findings (`tight-padding`, `small-text`, `tight-leading`, `pure-black-white`, `group-gap`) are read against the screenshots from §3: a finding the capture contradicts is noted as a false positive for the evals, a real one is fixed or recorded as a deliberate exception. Native targets skip this step: their comfort comes from the platform's density settings, and the source rules cover what the scanner can see.

## Report

State what was verified with which tool, what failed and was fixed, and what remains unverified (with the reason).
