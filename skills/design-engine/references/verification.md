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
- Apple 27: glass slider fully clear and fully tinted, Reduce Transparency, Increase Contrast.

Tools: Playwright `toHaveScreenshot`, Compose Preview screenshot tests, Paparazzi / Roborazzi, swift-snapshot-testing. In `fix-part` mode compare before/after to confirm nothing outside the scope changed.

Look for: clipping and overlap, broken alignment to the grid, wrong platform idioms, contrast failures on glass or vibrant containers, focus rings hidden by sticky elements, empty/loading/error states actually reachable.

## 4. Motion check

- Slow motion down (Simulator › Debug › Slow Animations, Android animator scale 5×, the DevTools Animations panel at 10%) and watch each Motion Map moment: it starts from its cause, follows the chosen pattern, and settles without jank.
- Interrupt each transition mid-flight (tap back, drag again, click twice): it retargets instead of queueing or freezing input.
- Turn reduced motion / animations off on each platform: spatial motion becomes a crossfade or an instant change, state feedback still shows, and nothing is left at `opacity: 0`.
- Web: Lighthouse CLS stays near 0 during transitions; only `transform` and `opacity` animate (DevTools Performance shows no layout or paint storms).
- Eye comfort: no more than three flashes a second, no bright flash in a dark theme, nothing moves inside text being read, and auto-motion longer than 5 s can be paused.

## 5. Manual passes (report if not possible here)

Keyboard-only (every action reachable, visible focus, logical order) · screen reader (VoiceOver, TalkBack, Narrator, Orca, NVDA) · 320 px reflow on web · reduced motion on.

## 6. Design review

Re-run the slop check (generic catalog + the platform's tells) on what was actually built, and compare against the Final Prompt's acceptance criteria. Fix and re-check until they pass.

## Report

State what was verified with which tool, what failed and was fixed, and what remains unverified (with the reason).
