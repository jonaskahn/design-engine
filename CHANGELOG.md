# Changelog

## 2.5.0 — anti-slop as a closed loop

Earlier releases checked the plan against a ban list. 2.5.0 adds four parts around that check: a brief before the pilot, a check on what was actually rendered, a record that later sessions read, and rules for copy.

**Added**
- **Design brief** (`anti-slop.md`): subject world, the screen's job, one signature from the subject, rejected defaults with the next default each slides to, a block silhouette, and where boldness is spent. A self-test ("would I produce this for any similar product?") runs before the pilot. The brief is shown with the pilot.
- **Tiers.** Hard tells are never shipped unless the user explicitly asks for one. Soft tells need a chosen source or a reason in the brief. Stack: three or more different unrecorded soft tells in one viewport fail, even when each one alone would pass.
- **Hard tells:** one-sided borders (`one-sided-accent` and `one-sided-divider`; a border goes on all four sides or none), emoji as icons, invented proof, content hidden at rest, idiom leakage between platforms, and wrong glass.
- **Next defaults table**: what models reach for after each ban (purple → teal or cream, Inter → Space Grotesk or Geist, three cards → bento, left stripe → top stripe), and what to do instead.
- **Slop gate** (`slop-gate.md`): a scanner pass, screenshot tests (five-second, swap, silhouette, wave, desire, over-correction), a score line with pass thresholds, at most two fix loops, and a fresh-eyes review by a subagent that sees only the screenshots, DESIGN.md, and the brief. It runs on the pilot before it is shown, and after every build or fix.
- **`scripts/slop-scan.mjs`**: a zero-dependency Node scanner with 19 rules for CSS, Tailwind, JSX style objects, GTK CSS, XAML, and copy in native sources. It reads waivers from the DESIGN.md ledger and from inline `slop-ok:` comments, never flags fonts named in DESIGN.md tokens, and supports `--json`, `--max-soft`, and `--rules`. It exits 1 on an unwaived Hard tell.
- **Anti-slop ledger** in DESIGN.md (`## Anti-slop ledger`): Signature, Rejected defaults, and Deliberate exceptions in a fixed form that the scanner reads. It is locked like tokens and handed to every subagent and later session.
- **`copy.md`**: draft copy marked `[draft copy]` instead of lorem, facts never drafted, outcome-named actions, error and empty-state rules, and the buzzword and cadence tells (moved here from the catalog).
- **Maintainer evals** (`evals/`): a scanner regression fixture and a 12-prompt set scored on hard and soft tells, signature, the five-second test, desire, and clarity. The release bar fails if average desire drops by more than 0.3.

**Changed**
- `SKILL.md` step 9 is now "Brief and plan check". The pilot runs the gate before it is shown. Verification includes the gate. Precedence separates Soft from Hard lifts.
- References are offered as lessons rather than looks, and never lift a Hard tell.
- Clone reports the source's own tells, and saved references fill their Slop overlap from that report.
- `fix-part` offers to remove a Hard tell inside its scope (Recommended) and reports ones outside it.
- Missing copy may be drafted from the brief, marked `[draft copy]`. Missing facts stay labeled placeholders.

## Earlier releases

- 2.4.1: intent never assumed, options with a recommendation, palette picks from context-fitted samples
- 2.4.0: design library: detect and reuse first, pilot screens before DESIGN.md, per-component and per-screen docs
- 2.3.3: transparent logo, demo gallery above Install
- 2.3.2: concise usage-first README, teal grid-to-glass logo
- 2.3.1: context-driven palette, locked early and recorded in DESIGN.md
- 2.3.0: resolved rule conflicts, tightened SKILL.md, centralized questions and unattended rules
- 2.2.0: native-first motion and transitions, context-fitted per screen
- 2.1.0: web layout archetypes, 17 new reference brands, slop generations
- 2.0.0: platform profiles, fix-part and clone modes, component and page verification
- 1.2.1: brand fallbacks no longer reintroduce banned fonts
- 1.2.0: prompt audit: resolved conflicts, single-sourced the rules, normalized brand files
- 1.1.0: anti-slop engine, design grounding, prompt-audit cleanup
