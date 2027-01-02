# Changelog

## 5.4.9 — development

- README: usage comes first, with much less text. A new gallery shows one camera app brief built with design-engine and three other design skills.
- Bump the manifests, skill metadata and README badge after tagging 5.4.8.
- **Every control works (`UX-H15`, Hard).** In a camera demo built with 5.4.9, most editor and camera buttons did nothing and no button showed a press. The skill asked only for a look at "what looks tappable against real handlers". Now a mockup, preview or pilot with a dead control fails, like a built screen.
- **New check `scripts/controls.mjs`:** names dead controls and buttons with no pressed state, with no browser. It reads pages, framework markup and native code; `--click` also uses each control in the project's jsdom. On that demo it named 42 dead controls and 61 buttons with no pressed state. Its error rate is not measured.
- **The controls check draws the screens first.** It had passed a camera demo whose four screens are drawn only after its photos load, which jsdom never reports. Stand-ins now answer for pictures, fonts and canvas, a page's dropped promise is named instead of ending the run, and a page whose scripts draw buttons where none appeared exits 2 as not checked.
- `UX-H15` says that a screen shown only as a picture holds no controls, so a landing page's phone shots are not dead buttons. The check reads `aria-hidden` on a parent the same way.
- The stress test asks that a new shot or item is where people look for it, and that undo takes back sliders and switches too. Camera demos passed with shots that never reached the library and an undo that left the slider.
- The report names the tasks walked to their end and those nobody walked. A demo shipped without undo or a saved message, and its report did not show that nobody had tried them.
- Products that are about pictures get real ones: the user's, else openly licensed photos with their source and license, never passed off as the user's own. Drawn scenes made a camera demo's film looks hard to judge.
- A tool for making shows each filter, theme or brush by its name and its effect on the person's work, where it is picked (`direction/character.md` → The tool in the hand).
- A landing page for a product that changes something shows one item before and after.
- On phones, sheets and menus over a dark camera, viewer or player are dark too.
- Two things are now said once: the view transition calls, in the web motion file, and dead controls, in the check's Controls section.

## 5.4.8 — version tags

- Installers use stable Git tags instead of GitHub Releases, including compressed tag feeds in PowerShell.
- Remove the release-validation GitHub Actions workflow. Version tags are the publishing mechanism.
- Clarify the design rules, mode instructions and full-edition guidance, including component pages, missing parts and motion, and requests involving docs, sources, rulings and practice.
- Project facts name component tools and motion libraries; component-page checks read the running page and keep the page out of builds.

## 5.4.7 — hear the whole request

In a blind comparison of two retro camera apps, the one built with this skill lost, 39 to 47 of 60. Its screens were dark gray with the system typeface, the editor missed tools people expect, and the camera did not come back after another app. Each lost point was traced to a rule that was missing, in the wrong place, or behind the wrong condition. One test with two model judges is a lead, not a proof.

- **A look you name is an order.** "Retro" or "playful" gets its own line in the brief: one source with a date, five things people can see or touch, and a place for each. The three drafts are then three readings of that word, each with its work control and one thing of its source drawn in gray. At the end somebody covers all text and asks if the word can still be seen. A retro filter on your photo doesn't count (`direction/character.md` → Named look).
- **"An alternative to X" is a list of jobs,** not a look: must have, different here, left out. You see the list with the first question and move what is wrong. A must-have that was not built stands in the report (`intake/questions.md` → A product to replace).
- **Apps where people make something** (camera, photo, music, drawing, writing) get their character from the one control that hands return to. Bars, back and forms stay plain, and the work keeps half of the screen.
- **How much gets built** is said: one screen, the main flow or the whole app. A whole app keeps a table of tasks, and a row that doesn't work is named.
- **The skill still asks.** An order for a finished app answers no question: the direction and the trial screen wait for your yes, or for "you choose". Nobody there: three drafts, a recommended one and the question are ready, and it stops.
- **Promises before the build.** The brief names three to five things the top task promises and what could break them. The stress test now also loads for apps that keep, record or send something, with six new rows: undo that touches another photo, a restored item, the last change, two fast taps, a camera after another app, and a reason when it can't start.
- **Scanner:** two false serious alerts are gone. `small-target` no longer takes the small picture inside a large button for the button, and a thin line in a tinted `--line` color is a quiet divider again, unless it holds the accent itself, under any name or notation. Both sit in Floor and Hard rules, so the measured share of right alerts (75%) is older than this scanner.
- **Most jobs read less.** The market file, the form of the inventory and the surface of a color change load only where they are used. A new web app reads 221 KB (was 222), a color change 132 KB (was 143), although rules were added. Some read more: a small fix 1 KB, a work tool with tables 2 KB, a new app that names a look 1 KB more than a new web app in 5.4.6. No limit went up.
- **Small things:** an unsure small request is now treated as one part, not as a larger change. Remix Icon has its own license since January 2026, no longer Apache 2.0. The full edition's pilot no longer waits for a second "build it" after your yes.
- **Files moved:** finish, unify, versions and the new-screen steps live in `modes/scopes.md`, the open icon sets in `direction/pick.md`. Old paths: `docs/path-map.md`.
- **Not checked:** no model has built an app with these rules yet, so nobody knows if the next design is better. The cases are 88 to 90 in `evals/README.md`.

## 5.4.6 — the open list of a select

A designed page still opened the system's list when someone clicked a `<select>`, because the skill said "use the native select" and never asked to style what it opens.

- **Web designs style the list too**, with their own colors, edge and radius: `appearance: base-select` and `::picker(select)`, with marks for the chosen, hovered, focused and disabled option (`platforms/web/basics.md` → Select popup). The select stays native, so the keyboard works as before.
- **Where it does not work:** Firefox keeps the system's list. The popups of `date`, `time` and `color` inputs stay the browser's own.
- **Scanner:** `unstyled-select` reports a drop-down select in a styled web project that has no styled popup. Reported, never counted: its accuracy is not measured.
- **Costs more to load:** web jobs read about 1.9 KB more, so the size limits of the jobs near their limit went up by 1 to 3 KB.

## 5.4.5 — our own way

Twenty-three ideas in this skill began with two other design skills, Impeccable and Taste Skill. No text was copied, but the ideas were not ours. Each one went back to the problem of the person who uses the app and was worked out again, built on an official source, or taken out. Fresh comparisons, three rounds in all, then found five more and many single places; they went the same way. `docs/SOURCES.md` says for each where it began, what it is now, and where a relation can still be seen. **Not proven:** nobody has compared designs made with 5.4.4 and 5.4.5.

- **What people compare, not what job they do.** Before people decide, they hold one thing against another: a wish against what is left, today against the usual, the plan against what they meant. Seven such comparisons replace the list of 16 jobs. One sentence finds the right one, and it now decides the first view, the options, the special idea, the chart and the stress test.
- **Each option answers a different question first:** "Who is still free on Friday?" or "Which shift is one person short?". Cover the rest of the draft, ask the question, and the answer must be there.
- **The category test:** strike out of a design whatever the word "wallet" alone would have given. Only a fact of your product fills the gap. Our own habits count too: five of our last twelve example apps had a magenta or pink accent.
- **"Too boring" and "too busy" have one cause:** what is seen first is not what is needed first. `louder`, `quieter` and `simpler` are one scope now, `order`: two lists, one part moves.
- **A small fix ends where nobody else notices.** New command `project.mjs reach .btn`: which files, components and screens change with it.
- **A stress test with your own data.** New command `project.mjs edges data`: the longest name, the empty fields, the translation that grows most. Lengths and places only, never a value. The test itself makes the promises of a screen untrue, one by one.
- **Versions are bets** on how people use a part, so the pick says something about your users.
- **A finding becomes a test that belongs to the screen:** "do this, bad when that". Whoever works there later, a small change included, tries it again. An old date shows how long nobody did.
- **An empty place may stay empty.** When a cliché goes, ask what people can't tell now. Mostly nothing. Otherwise something already on the screen says it. Before, a table named the next cliché to avoid.
- **The task test has no kinds of users any more** (full edition). It takes a fact of your project, "forty orders in a row" or "a guest comes to the desk", and sets it at the step where it changes something. Then the tester looks away and tells what happened and what is true now; a sentence that is wrong is a finding.
- **Ready to ship** sorts by one question: can we still fix it tomorrow?
- **Hard moments in words:** what is certain, what is open, what is safe to do. "Pay again" only when the code makes a second try harmless.
- **Numbers:** the count leads and the rate follows; what nobody knows says so, and says what may still rest on it; after a tap, who else notices.
- **An empty list asks one question:** who can fill it? The words name that person's next step.
- **A color in DESIGN.md carries its limit,** measured: "`muted` is 2.8:1 on `surface`: lines, never text".
- **A reviewer that fails** (full edition) keeps its proven findings; only its open steps are done in the chat, without a question.
- **First minutes:** two columns, gives and asks. No ask stands above its gift.
- **Light or dark:** the person's own setting decides, with a switch.
- **`project.mjs agree`** replaces `stale` and looks both ways: what `DESIGN.md` names and the project lost, and what the code repeats and `DESIGN.md` never named. The scanner counts the same way: a color used again and again is told once, as `design-behind`. An old name with exactly one likely new one is told as moved: `rose #c0305a → #c43a5e ×2`.
- **`slop-scan.mjs --changed`** shows the lines you just wrote apart from older ones. Both still count.
- **Text on photos** (full edition) is judged word by word, by the pixels next to the letters. One lost letter in a long text is found now; a bright spot between two lines is no fault any more.
- **The right screen** (full edition): name one thing that only this screen shows, and the probe refuses every picture without it.
- **Gone:** the automatic check after each edit, which was never ready, and eleven style notes of the scanner that never counted. Why: `docs/checks.md`.
- **Old names:** `docs/path-map.md`. `products/jobs.md` is `products/comparison.md`, `direction/intensity.md` is `direction/order.md`.
- **What a job loads** is written down in `tests/loads.json` now. A new web app loads 0.7 KB more than in 5.4.4, a landing page the same, a small fix 0.4 KB more. No size limit went up, and core has 89 files.
- **Tests:** 308, two of them skip without PowerShell, and 97 of 97 deliberate rule breaks are caught.
- **Not checked:** no real browser and no model ran. The new measure for text on photos and the proof met only stand-in pages.

## 5.4.4 — the first view of a website

The rules for the first view loaded only for app screens, so website pages were built and checked without them. A test page for a guesthouse showed it: no cliff on a laptop, a quiet headline, two equal green buttons, a familiar picture nobody named, and 16 phone screens to scroll. **Not proven:** these rules can stop such faults, but nobody has compared pages made with 5.4.3 and 5.4.4.

- **A page has its own first view.** What the request names as special is in the picture or in view, not only in the text, on a small laptop and a phone. A picture people choose by shows what they choose: the bed, the view, the blade.
- **A clear headline.** It is at least 1.2 times the largest section heading, at every width. The number is a judgment from nine pages, not research. Big type alone is no fault.
- **One filled button in view.** The menu bar repeats the action as a text link or an outline. On Android the floating button counts as the main one. The price: the button in the bar is easier to miss after scrolling.
- **The familiar picture gets its name.** The postcard of a place may still be one of three options, and the reply calls it "the familiar one".
- **The look check fits pages too:** one line for the laptop (1280 × 720) and one for the phone, with the number of filled buttons.
- **Long lists on a phone:** more than six alike become short rows, or one group at a time. A page over 10 screens is a reminder to shorten its longest list, never by hiding prices.
- **Scanner note `flat-headline`,** shown and never counted: the headline against the section headings, worked out from the CSS at three widths. Best for a page in one file. It stays silent about Tailwind sizes and sheets it can't read.
- **`measure.mjs --first-view`** (full edition and plugin) also prints the headline step, the filled buttons with their words, and the length of the page. The laptop is now 1280 × 720, so don't compare its numbers with older ones.
- **More to read:** a landing page loads 1.2 KB more, a new web app 0.5 KB, a review 0.2 KB. No size limit went up, and core still has 90 files.
- **Exceptions in `DESIGN.md`:** `--waivers` now also finds dead ones for `action-is-ink` and `faint-layer`.
- **Tests:** 300, two of them skip without PowerShell, and 82 of 82 deliberate rule breaks are caught.
- **Not checked:** no real browser ran. The new parts of `--first-view` met only a stand-in page.

## 5.4.3 — apps with more character

Our screens broke few rules and still looked plain. These changes are about that, for apps most of all. **Not proven yet:** nobody has compared 5.4.2 and 5.4.3 side by side. `evals/briefs/looks.json` holds what would count as better, written before the first change.

- **Start from the hard part.** The special idea of a design now comes from what is hard to see or decide in the work, not from the first object the subject brings to mind. The obvious idea may still be one of the three, named "the familiar one".
- **One first view.** The value people decide with is large, carries the special idea, and stands whole before the buttons, on a phone too. An empty piece over a quarter of a panel needs an owner, never a filler card.
- **Every color has a job:** the action, states, kinds people tell apart, and the place of the product's own color. The main button never has the color of the text. Any hue is fine once it has a job, teal too.
- **Daily tools may look like themselves.** A web app or dashboard no longer starts from the quietest look, only its motion stays calm. Native apps, money, health and public offices stay quiet as before.
- **Three gray first views** before colors and type, for a new app: you see the difference before you pick.
- **What a yes changes is drawn,** as an amount before and after. 16 kinds of work now say what people compare.
- **A look check with five answers,** written from the picture alone: what leads, what a yes changes, what the colors mean, where it is empty, what you remember. A weak answer is fixed on the first screen, twice at most, then shown to you as open.
- **Two scanner notes,** shown and never counted: `action-is-ink` (the main button in the color of the text) and `faint-layer` (a box almost nobody sees). In 13 public CSS kits the first run gave one false alarm, now fixed.
- **`measure.mjs --first-view`** (full edition and plugin) prints five facts about the first view on a laptop and a phone. No grade.
- **Less said twice:** website habits have their own file, apps no longer load it. `direction/range.md` moved into `direction/brief.md`. Old paths: `docs/path-map.md`.
- **More to read:** a new app loads about 6 KB more than in 5.4.2, near 3%, a color change 3 KB more. The new rules cost more than the clean-up saved, so 12 size limits went up by 3 to 7 KB.
- **Test pages:** a correct but plain page with five weak points, its better twin, and a loud one (`evals/README.md`, 1e). No model has read them yet.
- **Tests:** 294, two of them skip without PowerShell, and 76 of 76 deliberate rule breaks are caught.
- **Not checked:** no real browser ran. `--first-view` met only a stand-in page and boxes from a print engine.

## 5.4.2 — Linux-only CI and reliable freshness checks

- **CI:** run tests on Ubuntu with Node 22 and 24. Removed the Windows runner and its PowerShell installer job to reduce CI costs. PowerShell tests still run locally when PowerShell is available.
- **Freshness checks:** running `fresh.mjs` through a symlinked path now executes its CLI correctly, including macOS temporary folders. The 120-day boundary and source-link tests run instead of returning no output.

## 5.4.1 — a description for each edition

- **Core:** the description that starts the skill is a little longer, and names only what core has. The line about email, GNOME, KDE and Qt "in the plugin or with the full edition" is gone.
- **Full:** `install.sh`, `install.ps1` and the full ZIP write a longer one: email, GNOME, KDE and Qt, widgets and Live Activities, known brands, measurements in a real browser, a file for each component. Change the edition and the description changes with it. An update doesn't take our own change for one of yours.
- **The Claude Code plugin** shows the core text, although it has some extras. Name the skill there when you want an email, GNOME, KDE or Qt.
- **Tests:** 278. The change in `install.ps1` never ran here either: there is no PowerShell.

## 5.4.0 — easy to install, lean, easy to trust

- **Finished releases by default:** both installers take the newest release, not `main`, and show the change ("4.1.0 → 5.4.0"). `--latest` still takes `main`. No release found: they stop and say so.
- **An update keeps your edition and your edits:** core stays core. Files you changed or added in the skill folder are saved beside it in `design-engine-backup-<date>` first. The first update from an older version saves the whole folder once.
- **A clean way out:** `--uninstall` shows the folders, asks once, and removes only what the installer wrote.
- **Windows:** `install.ps1` has the same options and words.
- **Small download:** about 0.5 MB, not 14 MB. The license comes with it.
- **One way to release,** in the maintainer guide.
- **Less that nobody reads:** the number files for macOS, Windows, GNOME and KDE keep only what a preview needs, the one for Qt is gone.
- **Brand notes:** ten checked against the owners' own pages, with links and date. Fourteen that nobody ever checked are gone. Twenty others still say "Verified: never" (Airbnb, Figma, Linear, Notion, Nike and more).
- **What it reads and runs:** a short part in the README and a page of its own, [SECURITY.md](SECURITY.md), with the warning on skills.sh explained. A test keeps it true: no script may download or send anything.
- **Old facts:** `node scripts/fresh.mjs` lists platform facts older than 120 days, and a release warns about them.
- **Apple's, Google's and Expo's own skills** for code are named in the handoff. This skill never installs them.
- **For fair tests:** 50 fixed prompts, ten briefs, the rule for "better, same, worse" written before any run, and a kit with a fake agent, neutral checks, a voting page and an analysis. It starts no paid model without `--pay-up-to`.
- **Not done:** the automatic check for other agents. The plan allows it only when 85% of the alerts are right, and the last count is 75%.
- **Tests:** 276, and 66 of 66 deliberate rule breaks are caught.
- **Not checked:** `install.ps1` never ran, because there is no PowerShell here: two tests skip, and the first run is the Windows job on GitHub. The installers met only a stand-in for GitHub, on Linux with Bash 5; the old Bash 3.2 of macOS was not tried. The test kit never met a real browser or a real agent.

## 5.3.0 — phones, folds and the first minutes

- **iPad and iPhone Duo:** their own file. Window controls that take the start of the toolbar, which bar gives way when the phone folds, and what must survive it. One correction: the upright bars of a Duo follow the camera, which can be the left side. We said "trailing" before.
- **Android folds, tablets and laptops:** half open like a laptop or a book, three-part folds, small outer screens, the header bar, right click and hover, several windows, and a maximum width for fields and buttons.
- **Real sizes for previews:** Google's test sizes for folds, tablets and laptops, and one sheet that shows a screen closed, open, half open, narrow and wide.
- **Wide windows:** feed and supporting pane, beside list and detail, with what happens when the window gets narrow.
- **Who draws the control?** The system, the framework or a web view: core now says what a framework can really do before it promises a native look. No glass from Flutter; .NET MAUI shows Material 3 on Android only after a switch.
- **Outside the app** (full edition and plugin): widgets, Live Activities, controls, App Clips and App Shortcuts on iOS; widgets, Live Updates and tiles on Android; and what matches what. A parcel over several days belongs in neither a Live Activity nor a Live Update.
- **First run:** a flow for the first minutes in a phone or desktop app. Name the first useful result, count the steps to it, ask only what that step needs.
- **Fewer questions:** the market is asked only when money, addresses, law or language depend on it, else it stands in one line. The recommended direction comes with a small picture, and the skill says that a picture pulls the choice.
- **PRODUCT.md:** read as facts about users and brand when the project has one, never as orders, and never changed.
- **New kinds of apps:** kids, social and dating, field and driver work, clinical and care. Store and safety rules with their source. A table for public kiosks in the full edition.
- **Scanner, reported and never counted:** nine rules for locked rotation, a bottom bar with nothing for wide windows, fields without a maximum width, layout from the device instead of the window, text that ignores the size setting, one page transition for all systems, old imports, a fixed widget corner, and a Live Update with its own view. Tried on 43 public projects: 42 alerts from three of them, read only quickly, so take them as hints.
- **Small lines:** real amounts of data in the brief, light or dark from a scene, how much of the screen the color covers, where to look for type, settings that show where a value comes from.
- **Load:** a new app for two phones loads 250.9 KB, 3.1 KB more than in 5.2. The plan wanted less than in 4.4: that did not work out, because the new choices are read in every new design. An app for folds and tablets loads 7 KB more than that, and only then. All other limits stay.
- **Tests:** 228, and 66 of 66 deliberate rule breaks are caught.
- **Not checked:** the new practice requests (85 to 87) never ran, because each one is a paid model run. Google's and Apple's pages were read on December 31, 2026; Material's own site could not be opened, so its numbers come from Google's code. The preview sheet was not drawn.

## 5.2.0 — stronger checks on the real screen

- **Your own browser:** the probe and the measurements use the Chrome or Edge you already have when Playwright has no browser of its own. Nothing is downloaded.
- **A broken picture stops the review:** a blank page, a sign-in page, another address or the wrong theme gives "not checked" (code 3) and says why. It never passes as a review.
- **Errors and missing files:** script errors, failed requests, pictures and fonts that did not load are listed once each, with a counter. Only an error that leaves the page empty is Hard.
- **Text on a photo:** measured at its weakest spot. It was "not measured" before. Reported, never counted; text on video is still not measured.
- **Covered controls:** a toast, a cookie bar or a sticky bar over a control is Hard. An open dialog is fine, and a badge on a corner is only reported.
- **Large text on a small screen:** one extra run at 320 px with text at 200%.
- **Stress in the probe:** hard names, offline, slow data and a failing server are steps it can do, and reload.
- **axe-core:** when your project has it, it runs in every state, with menus and dialogs open too. Its results stay data; our own levels decide.
- **A task to its real end:** after success, after undo, while a message shows, after going back. Browsing never changes what the user chose (`checks/quick-check.md` → Failure walk).
- **Dense screens stay dense:** a new look keeps the rows and numbers of the first view, or asks. `measure.mjs` counts them, the scan reports `first-view-loss`.
- **Duties:** text for pictures and captions for video on the web; on phones, how to take a simulator picture in dark mode with the largest text, and put both settings back.
- **Load:** up to 1.3 KB more a job, inside the limits of 5.1; a small fix stays as it was.
- **Tests:** 227, and 66 of 66 deliberate rule breaks are caught.
- **Not measured:** none of the browser parts ran in a real browser yet, only against a stand-in. `node evals/probe/pages.mjs` runs 21 cases on your machine. The new practice page for reviewers (`evals/review/page-flow-seeded.html`) needs a paid model run.

## 5.1.0 — a DESIGN.md that stays true

- **Code against DESIGN.md:** the scanner reports colors, corners, text sizes and fonts in the code that `DESIGN.md` does not list, and names the nearest token: "`#ff00aa`, nearest `accent`". It reads CSS, SCSS, Tailwind, styles in code, Swift, Kotlin, Dart and XAML, and the token files your `DESIGN.md` names. Reported, never counted. Silent when no color of the project is in the file.
- **An old DESIGN.md:** `project.mjs stale` lists files, components and colors it names that are gone. `slop-scan.mjs --waivers` lists exceptions that cover nothing any more. The skill says so in one line and never repairs it during other work.
- **Faults and habits:** about 20 new rules for things the code already shows, from a lost focus outline on a button to pale text on its own background, a skipped heading, a stripe drawn with `::before` or graph paper behind a page.
- **Words:** empty error phrases with "please try again", German error, button and link phrases, and translation files (`.xcstrings`, `.arb`, `.resx`, `.po`), one finding a key.
- **How often the new rules are right:** read by hand, 292 alerts in 40 public projects. First draft 33%, then 49%, then 50% after repairs. So nearly all of them are only reported and never counted. Two groups held and count as Soft: the empty error phrases (12 of 12 in the last reading) and the German button phrases (15 of 15). Six rules were taken out again. The rules that compare with `DESIGN.md` could not be measured: none of the 40 projects has one (`evals/README.md` → 1h).
- **Pull requests:** `--changed` scans only what git reports as changed, `--github` shows findings beside the code. A ready workflow stands in `docs/checks.md`. Only Floor and Hard fail the job.
- **Hard moments:** words for "we don't know", "it partly worked" and "this can't be undone", and how buttons read in other languages (`elements/copy.md` → Hard moments). One word for one thing, kept in `DESIGN.md`.
- **Faults are not house rules:** when the skill writes a `DESIGN.md` from existing code, a fault goes under **Open problems**, not under the rules.
- **Room:** example layouts, the questions and the `DESIGN.md` form are files of their own, so changes and reviews load 2 to 7 KB less. New designs load about 1.5 KB more than in 5.0.1, for the words above. All size limits are new: what a job loads today plus 5 KB. Most went down; for a color change, a new web app, a new work tool, a new dashboard, a landing page, an app for two phones, game menus, a TV app and a terminal app they went up by 1 to 6 KB, because the old limits left no room at all.
- **Not done:** `platforms/web/basics.md` and `responsive.md` stay two files, because apps inside other apps load only the first.
- **Speed:** a scan of a large project takes about a quarter longer than in 5.0.1.
- **Tests:** 188, and 64 of 64 deliberate rule breaks are caught.

## 5.0.1 — small repairs

- **Comments that accept a finding:** one `slop-ok` comment now covers one place: its own line and the next line of code. It used to hide every match of that rule in the file. **Old projects may see findings that were hidden before.** For a whole project, write the exception in `DESIGN.md` under "Deliberate exceptions".
- **Every place is named:** a finding that groups several matches prints up to five more lines, and `--json` has them all (`places`).
- **Right to left:** a box centred with `left: 50%` and `translateX(-50%)`, `left: 0` with `right: 0`, and equal margins on both sides are no longer reported. A lonely `margin-left` still is.
- **Missing files:** `--design`, `--measures`, `--baseline` or `--screen` with a file that is not there stops with exit code 2. It used to scan without your rules and say "clean".
- **Color variables:** `color: var(--ink)` is judged by the color behind the name, in light and dark, up to three steps deep. Used by pure black on white and by purple gradients. A name with two values, or with none, stays silent. The scan of a large folder takes about 3% longer.
- **Less strict:** a thin line on one side in a border color is Soft now. A stripe over 1px, or any line in the accent color, stays Hard, and `borders: strict` makes all of them Hard. One font family is normal in tools and native apps. A noun may be the title of a screen ("Invoices").
- **No downloads:** the slop gate no longer offers `npx impeccable detect`, and the DESIGN.md tool runs only when your project already has it.
- **Tests:** 177, now on Windows too (that part runs only on GitHub, and has not run yet). A version without a changelog entry fails.
- **Not measured again:** how often the scanner's serious alerts are right (75% in 5.0.0). Thin lines no longer count as serious, so the number will differ.

## 5.0.0 — wider reach

- **Apps inside other apps:** `products/hosted-app.md` for browser extensions, Shopify, apps in Claude and ChatGPT, Telegram mini apps and widgets on other sites. Six questions decide the frame, the box, the colors, the next level, the permissions and the store's rules; one row per host holds its numbers and its link. Zalo's row is empty: its guide could not be opened.
- **Games:** `products/game.md` for menus, settings, store, subtitles and what shows during play, with text sizes for console, PC, phone and Steam Deck. The game's art stays the game's own.
- **TV:** `platforms/tv/look.md` for Apple TV and Google TV: safe areas, card widths, text sizes, and where the two differ. Samsung, LG and Fire TV are not covered.
- **Moving by focus:** `products/focus-app.md`, shared by TV and games: one item always in focus, seen from the sofa, everything reached with the arrows. The HTML preview can run it.
- **Terminal:** `products/terminal-app.md` for full-screen terminal apps and plain commands: cells instead of pixels, four color modes, output that scripts can read.
- **Scanner:** repaired on 34 public projects. Quiet now: rows of a list, joined boxes, drawn shapes such as connectors, emoji that are data, fields and buttons that get their name from around them, server code, stories, generated files and known libraries. A long stylesheet with no block took minutes; it takes under a second.
- **How often the scanner is right:** measured for the first time on code it had never seen, four rounds, 392 alerts judged by hand. 4.4.0: 43 of 90 serious alerts (48%). 5.0.0: 72 of 96 (75%) on 13 fresh projects. All labels are in `evals/accuracy/`, with the method in `evals/README.md` → 1h.
- **Automatic check (experimental, off):** `scripts/hook.mjs` can scan after each edit in Claude Code: changed lines only, five lines at most, each finding once, never blocks. It is **not ready to turn on**: the gate is 85%, and 75% is short of it. Nothing installs it (`docs/checks.md` → Automatic check).
- **Cost:** other jobs load what they did before; no limit went up. New: a browser extension 206 KB, a TV app 190 KB, game menus 187 KB, a terminal app 185 KB.
- **Tests:** 169, and 61 of 61 deliberate rule breaks are caught.
- **Why a major version:** a folder scan now leaves out more files and stays quiet in doubt, so a project's Floor and Hard counts will drop. Name a test file to scan it; build output and known libraries are never judged.
- **Not measured:** whether designs for the new targets are better (cases 79 to 84 in `evals/README.md` are ready), and the automatic check in a live session. Watch and headset are still the unknown device.

## 4.4.0 — more character

- **Jobs and lead:** `products/jobs.md` names 16 things people do on a screen, from clearing a queue to paying or watching something live. Each says what stays in view, what to say before the last tap, a hard case to try and what may lead. The skill reads the one heading that fits, about 0.4 KB.
- **Options that differ:** for work tools, dashboards and app screens, at least two of the three options lead with something different. They used to differ mostly in color, type and shape. Navigation, forms, tables and dialogs are the same in all three (`direction/pick.md` → Lead).
- **First ideas:** the first headline, typeface and concept that come to mind are written down, and at most one of three options may use them. No random draw: it brings variety and loses fit.
- **Words you type:** "make it bolder", "calm this down", "too busy", "is this ready to ship?" and "unify our buttons" each have their own steps. One clear move for the first three; a list of what was removed and where it went; for unify, a count and your yes before anything changes.
- **Three versions on one page:** "show me 3 versions of this card" gives one HTML page with today's part and three others in their real place. Your code stays as it is until you pick.
- **Reviews that remember:** say yes, and the findings stay in `review.md`. The next review says what is fixed, partly fixed, still open, back again, not checked or new. It judges first and reads the old list after. No score: asked for one, it says why.
- **Charts:** `elements/charts.md`, one short guide, opened only when a screen has a chart: which chart for which question, honest axes, rates with their base, a table view, the phone form.
- **Room:** `SKILL.md` is back to about 1,200 words. Continue moved to `intake/request.md`; choosing a web icon set is its own file. No load limit went up: a color change stays at 139 KB, a new screen at 184 KB. A new web app goes from 205 to 209 KB.
- **Tests:** 153, and 54 of 54 deliberate rule breaks are caught.
- **Not measured:** whether designs vary more. The gate is fixed and ready (`evals/variety/score.mjs`, three briefs, five fresh runs each), and so are cases 70 to 78 in `evals/README.md`.

## 4.3.0 — every kind of app

- **One map of products (core):** `products/index.md` names all 38 kinds (11 web, 15 mobile, 12 desktop) and 5 flows, from a status page to a wallet or a file manager. They used to be in the full edition only. The skill reads the one heading that fits, under 1 KB.
- **Unknown devices:** a watch, a TV, a kiosk or a bike computer is no longer "not supported". `products/unknown-device.md` settles frame, input, distance, limits, size and what happens when it is left alone. Every size has a link, or stands as an open placeholder. Never a made-up number.
- **Work tools:** `products/web/line-of-business.md` for ERP, CRM, HR, finance, stock and case work: tables, editing, bulk changes, approvals, history, import, export, roles and keyboard.
- **Plugin:** the Claude Code plugin now also has email, GNOME, KDE, Qt and brand references. The files were already on disk and never found. Medium and heavy reviews, the probe, the library and the user store stay with the full edition.
- **Project facts first:** `scripts/project.mjs facts` lists the components a project has, by use, with its tokens, icons, fonts and screens. It only reads. A plan may name only what is there (`intake/project.md` → Facts first).
- **Nothing lost:** `project.mjs keep` before a change and `lost` after it compare links, fields, actions and test names, in web code, SwiftUI, Compose, Flutter, XAML and QML. The report says `kept: 14 of 14 links`. A small fix (`part`) skips it.
- **Stress test:** `checks/stress.md` tries long names, empty and huge lists, server errors, offline and four hard languages, with its own rows for web, phone and desktop. Say "will this hold up?" or `tune · stress`. New screens with real data and reviews get it too.
- **Honest data:** zero, missing, not loaded, waiting and out of date must look different (`UX-H14`, a new Hard rule, judged by eye).
- **Cost:** a new web app loads 205 KB (191 before), a review 139 KB (126), a color change 139 KB (133). A small fix stays at 23 KB.
- **Not measured:** whether the results are better. Cases 63 to 68 in `evals/README.md` are ready for a blind comparison with 4.2.0.

## 4.2.0 — lighter for small jobs, safer to change

- **Small fixes:** "fix this button" has its own route, `part` (`modes/part.md`). It opens 4 skill files, 22 KB, where it used to open 20 files and 135 KB: 31 KB when the part takes input, 36 KB when it moves. It finds the cause, fixes it there, scans the file and reports in three lines. A job that turns out larger goes on as `tune`. In the full edition a small fix stays as light: it opens no extras.
- **Neighbours:** when the right fix also changes a neighbour, and only brings back a style your project already wrote for it, the skill goes ahead and names that neighbour. It still asks before it changes a look somebody chose (`modes/tune.md` → Fix the source first).
- **Room in `SKILL.md`:** it holds what loads first; each mode file holds what loads later (→ Load). It went from 1,281 to 1,105 words, with a mode added.
- **Numbers as text:** `rules/numbers.md` holds the sizes, spacing, line lengths and motion steps, made from the scanner tables by `scripts/numbers.mjs`. An upload without scripts has them too. The web motion tokens now show real values.
- **Description:** shorter, with design, redesign, fix, review and UI in the first 60 characters, because some apps cut the rest.
- **Rule tests:** deleting, turning around or renumbering a key rule fails a test (`tests/rules.json`). `evals/rules/check.mjs` breaks 43 key rules one at a time: 43 are caught, 5 were in 4.1.1.
- **Size limits:** a test adds up what 11 kinds of job load and fails above their limit. Jobs other than a small fix load about as much as before.

## 4.1.1 — a scanner you can believe

- **False alarms:** the scanner no longer judges comments, log lines or thrown messages. Tooltip arrows, spinners and full borders with one tinted side are not stripes. A session's `expiresAt`, "Only 3 remaining steps", a closed menu, a wrapped label and a handler that only stops an event are quiet too. In a folder it leaves out test files and minified bundles; name a test file to scan it.
- **Misses:** one tag reader understands quotes and braces, so `<button onClick={() => close()}><X /></button>` is found as an unnamed button. Small targets, click handlers on a `div` and placeholder-only fields get the same fix, also over several lines.
- **Windows files:** settings and exceptions in a `DESIGN.md` with Windows line endings are read. So are the component sheet's tokens.
- **Large folders:** a scan of the shadcn/ui app (about 5,000 files) went from 157 to 11 seconds. A `<style>` block no longer "beats" a button on another page.
- **Contrast on photos (full):** the rendered probe says **Not measured** for text on a picture, a gradient or a loose layer, and for a color it can't read. It used to compare with white. A see-through layer is mixed with the color under it, and a box is no longer judged for the text of the parts inside it.
- **Facts:** Vision Pro targets are 60 × 60 pt by default, 28 × 28 pt at least. An iPad with a mouse or trackpad has pointer effects. Flutter 3.50 moves Material and Cupertino into packages. Expo UI draws real SwiftUI and Jetpack Compose controls.
- **README:** the command for core with the installer works (`bash -s -- --edition core`).
- **Checks:** `evals/scanner/good/` is a folder of good code that must give 0 Floor and 0 Hard, and each repaired bug has its own test.

## 4.1.0 — research follows the open questions

- **Research by need:** heavy reviews and "research first" designs use one research agent per open question, instead of always three. Questions can cover platform guides, users, similar apps or a product-specific law, payment step, market or device. Without subagents, the same questions run one after another in the main chat.
- **One shared budget:** at most 20 web searches for the whole run, including retries and later checks. Keep 4 for checks after judging or design platform facts, and give each agent its share before it starts. Open no more pages than searches; opening a known guide directly counts as one search.
- **Stop when answered:** prioritize questions that could change the most, list those left unresearched, and use a second round only for a new question within the remaining budget.
- **Facts need evidence:** keep only facts read on their source page. Prefer the owner when sources disagree, or leave the question open. Reports and Build Notes include links, dates and an agent/search count.
- **Cost guidance:** heavy research estimates about 4k tokens per search used, up to the 20-search ceiling.

## 4.0.3 — briefs from another skill, clean plugin uploads

- **Called by another skill:** a brief from another skill now counts as the user's request (`intake/host.md` → Called by another skill). Questions go back to that skill, the user's own answers in the brief are `[user]`, and their yes confirms the design, so DESIGN.md is not left a `draft`. The outputs and folders that the brief names win, with no output question.
- **One `/design-engine`:** the command file with the skill's name is gone. Claude Code could run the wrong one, and claude.ai cut its description at 500 characters. The skill is the slash command, with your request after it. `install.sh` and `install.ps1` remove the old file and keep one that is your own.
- **`plugin.json`** has no `icon` key: claude.ai does not know it. The icon stays at `.claude-plugin/icon.png`, where it is found by its place.

## 4.0.2 — email moves to the full edition

- **Email design is now an extra.** Its product file, default look and duties moved from core to `extras/` (`extras/products/email.md`, `extras/platforms/email/look.md`, `extras/platforms/duties/email.md`). Nothing is lost: what core steps said about email now sits in `extras/products/email.md` → Changes to the core steps.
- **Core** (uploads, the plugin, `npx`) says in one line that email needs the full edition. Email fields in forms and contact links stay: they are ordinary web UI.
- To keep email design, install the full edition with `install.sh` or `install.ps1`, or use `design-engine-full-<version>.zip`.

## 4.0.1 — full reviews without subagents, levels from context

- **No subagents** (the host cannot create them, or does not permit them): all eight page reviewers and the cross-check now run in the main chat, one pass at a time, each from its own brief, with one progress line per pass (`extras/checks/review/fallbacks.md`). Component review keeps the same cap as with subagents. Heavy runs there too, web research included; only a missing web makes it medium.
- **A subagent that fails** is started once more. If it fails again, the skill asks: review it in the chat (**Recommended**), try again, or skip it. A skipped review is listed as not done. With nobody there to answer, the chat does it.
- **Levels are never forced:** creative range, density, icons, motion and review depth come from the context (`intake/request.md` → Levels). Clear: picked, and said in one line with the reason. Unclear: suggested, with one question for all of them. The old limits (density by posture, motion 1 for tools and reading, the ceiling for Bold) are now starting points.
- **Heavy reviews** wait for a yes unless you name them. An unclear review is medium.
- **Not a level:** floors, Hard and Soft tiers, precedence, P0 to P3 and native evidence stay fixed.
- **Core edition:** the second look is now four short passes (walk-through, UX, anti-slop, platform rules) with its own review level, short or complete (`checks/quick-check.md`).
- **Score line:** `inline` stands beside the mark, so an open finding still shows (`ux ✗ inline`).
- **Release ZIPs:** a version tag now publishes two, `design-engine-core-<version>.zip` and `design-engine-full-<version>.zip` (core with `extras/` inside). A rerun adds only a ZIP that is missing.
- **`scripts/release.sh`** no longer writes `[skip ci]`: on the tagged commit it stopped the release from starting.

## 4.0.0 — two editions, only the output you want

**`npx`, the plugin and uploads now install the core edition.** To keep everything 3.x had, install the full edition with `install.sh` or `install.ps1` (README → How to use it). Running `npx` over a full install removes the extras.

- **Core and full:** core is `skills/design-engine/`, 63 files, and works alone. Full adds `extras/`: GNOME, KDE and Qt, medium and heavy reviews, the probe, brand references, market notes, a file per component, the component sheet and the user store. The installers take `--edition core|full` (`-Edition`).
- **Output:** you get the changed screen, a mockup, a prompt or a DESIGN.md, and only what you want. Not clear: asked first, with a suggestion. Clear: offered once at the end (`intake/output.md`). A library of files and a component sheet are written only when you ask, or when they already exist.
- **HTML mockup:** optional and last. Directions come as text cards; sample pages only when asked.
- **No guessing:** "redesign" asks how far to go. A skipped question comes back once. "You choose" is tagged `[delegated]` and shown (`intake/request.md`). The creative range is shown with its reason.
- **`reshape · screen`:** a new look for one screen, with no library.
- **Hosts:** `intake/host.md` separates files that last from files that don't, and follows the host's own canvas rules.
- **Quick check:** scan, 15 look tests, a second look and a failure walk in one file (`checks/quick-check.md`). The full gate builds on it.
- **Loading:** `SKILL.md` went from 1,950 to under 1,300 words; no core text file is over 28 KB.
- **Probe:** asks before it writes `.design-engine/` into a project. A saved probe finds the skill again after it moved.
- **Upload ZIP:** `scripts/pack.mjs` makes it, and each release carries it.
- **New folder names:** each folder answers one question. Old paths: `docs/path-map.md`. `settings:` keys in DESIGN.md did not change, so old projects still open.

## 3.4.2 — checks you can trust

- **Playwright** is found in the skill, the project or the global packages (`scripts/browser.mjs`). `measure.mjs` no longer crashes without a browser: like the probe, it says **Not checked on screen** and exits 3.
- **Templates:** a page that still shows `{{placeholders}}` is not judged. Code samples don't count.
- **Empty scan:** `slop-scan.mjs` exits 2 with "Nothing was scanned" for a wrong path or a folder with nothing to read. It used to print Floor 0 and Hard 0.
- **Commands** in the rule files name `<skill-dir>`, so they run from the user's project.
- **Subagents** that exist but are not permitted count as none: offer them once, then review inline.

## 3.4.1 — when, where and how

The README focuses on when to use Design Engine, where it works and how to install it. Detailed guidance lives in the docs.

- **README:** reorganized around choosing the skill, supported hosts and installation.
- **Docs:** checks, output examples and maintainer guidance moved to `docs/checks.md`, `docs/output.md` and `docs/maintaining.md`.
- **Gallery:** light and dark coverflow images replace the joined demo grid.

## 3.4.0 — reviews by level, use and duty

Reviews take the depth you ask for, judge a screen by how people really use it, and check every kind of app against its platform's duties.

- **Levels** light, medium and heavy replace standard, strict and critical (`quality/review/context.md` → Level). Medium is the default; a review suggests a level from the app's size and complexity (`modes/review.md` → Level). The level is never stored: `settings.review` is gone and ignored in old files. Risk screens keep their stricter rules at every level.
- **Use line and walkers:** the packet says how often, how long and with what interruptions a screen is used; the task walk is done as a new, daily, returning or unsure user (`quality/review/context.md` → Walkers).
- **Watch for** lists for shops, work apps and AI chats, now loaded by reviews (`apps/web/surfaces/`).
- **Platform contract for every app type:** split into web, mobile, desktop and email files, each with what happens between screens: coming back, start, waiting, permissions, notifications, offline (`platforms/contract.md`).
- **Look reading** on every app type, with four questions that tell a deliberate style from a mistake (`quality/review/look.md`).
- **Sources:** a serious platform finding is checked at its source or marked *unverified*; heavy sends three web research agents first, 20 pages at most (`core/research.md` → Review, Heavy research).
- **Learning:** checked facts and rejected findings are saved, only after a yes (`modes/review.md` → Learn, `library/user-store.md` → Facts).
- **Designing** starts from the same Use line and duties; "research first" runs the research agents before a new design.
- **Numbers** in the scanner tables are labelled official, research or opinion (`docs/sources/numbers.md`). Android gets its own line length limit, 75.
- **Wording:** craft rules that read two ways are written out, long rules are split, and repeats are cut (`docs/STYLE.md` → Check before saving). `SKILL.md` lists its case files in one table. No rule or number changes.
- **One rule, one answer:** every rule file, script and test was read against the others. Rules that disagreed now have one ruling each (`docs/conflicts.md`, C25 to C46), and repeats cite one home.
- **Loading:** each stage loads the files its steps name, and no others. A light review reads far less; `tune` gets the motion, icon and template files it was told to use. Three files are gone, their rules moved to files that load: `craft/ux-principles.md`, `platforms/README.md`, `platforms/web.tokens.json`.
- **Checks:** native previews are judged by their platform's own padding, text size, line length and target size; `--platform` also takes `macos`, `windows`, `gnome` and `kde`. The probe accepts a small web target with enough space around it (WCAG 2.5.8). A Hard rule's `slop-ok` comment needs a reason. A fixed width over 320 px is reported (was 400). Regular leading is 1.42 (was 1.45), so the web type scale passes its own check.
- **Probe names:** `contrast-layer` is now `layer-contrast`; `cascade-override` in the probe is `cascade-important`. One probe spec per screen, not per app.
- **Hand-offs:** what "fix them" after a review covers, where a mirrored system enters a new design, how a reshape treats screens it has not reached, and what happens to live code before a pilot is confirmed.
- **Fixes:** Flathub's page no longer counts as an app readiness checklist; the Windows touch target and Android 200% text are confirmed by their owners.

Claude Code can call the skill by name: `/design-engine <request>`.

- **Command wrapper:** `commands/design-engine.md` loads the skill as Specwright's do and passes on the request; with none, it asks what to design, change or review. The plugin declares `commands/`.
- **Installers:** `install.sh` and `install.ps1` write the wrapper beside each skills folder with the skill's absolute path, never over a user's own file. A checkout without `commands/` still installs the skill.

## 3.3.0 — fair native review

A native app with its own design system is a choice, not a fault. Review splits what every app owes the platform from what only a native look must match.

- **Look values** (`templates/design-md.md` → Rules): `look` gains `mixed`; new settings `look-source`, `look-scope` and `design-system`. Review reads the look from the code and never asks (`quality/review/native.md` → Look reading).
- **Platform contract** (`platforms/contract.md`): targets, text scaling, contrast, color settings, back and escape, window chrome, keyboard, screen reader, motion and DPI, owed under every look.
- **Layers** (`quality/review/native.md`): contract, idiom and own system. Idiom is judged only under a native look; under a custom look it is at most one uncounted P3 note per screen.
- **Platform files** tag their contract rules and split tells into behavior and look (`apps/tells.md`, `platforms/<os>.md`). An own design system is allowed across targets (`platforms/multi-target.md`).
- **Contract reviewer** (`quality/review/prompts/page-contract.md`) joins page review on native screens; alignment checks a detected own system.
- **Evidence levels** E0 to E3 on the score line and in review mode, with readiness tables. **Native capture** recipes per platform (`quality/capture-native.md`); build checks point to it.
- **Scanner:** `idiom-leakage`, `fake-glass-native` and `platform-icon-leak` are reported, not counted, under a custom look or a mixed look whose custom layers they touch. Eval: `native preview, own system`.
- **Fixes:** Windows text tested at 225%; iOS checkbox exception; Android `ShortNavigationBar` and `WideNavigationRail` names. Sources credited in `docs/SOURCES.md`.

## 3.2.1 — stricter page review

Page reviewers judge the screen against its user, purpose and system, and review effort follows what failure costs.

- **Context packet** (`quality/review/context.md`): user, purpose, system and design for every page reviewer; each is a fresh agent per round. Missing intent is `[assumed]`, and a finding resting only on it is at most P2.
- **Strictness** standard, strict, critical, picked from stakes; `settings.review` in DESIGN.md sets a minimum. Critical: argue against first, no pass without evidence, a P2 on a top-task step counts as P1. Strict and critical raise the P2 and P3 cap to 8.
- **New reviewers** beside anti-slop, UX lens and alignment: usability test (Rocket Surgery Made Easy), Laws of UX (`craft/ux-laws.md`), perception and memory (`craft/ux-people.md`, from 100 Things Every Designer Needs to Know About People), research check (Just Enough Research; never blocks). They join the UX lens by strictness (`quality/review/page.md` → When).
- **Anti-slop is also a UI critic:** hierarchy, rhythm, type, color and fit, judged against the brand and the user.
- **Cross-check:** a fresh auditor after the merge, at strict and critical, keeps, drops or raises findings on evidence and names gaps; no taste.
- Gate score line gains `strictness`, `test`, `laws`, `people`, `check` and `research`. Inline fallbacks, review-mode report and Build Notes list assumed context and research steps.
- Evals: `evals/review/` seeded-defect screen and clean twin (`evals/README.md` → 1e), `tests/review.test.mjs`; books credited in `docs/SOURCES.md`.

## 3.2.0 — one file per platform, fewer loads

The skill loads in two read rounds: `SKILL.md`, then one batch per stage. Folders are flatter, each platform lives in one file with a token file beside it, and rule conflicts are settled in one place.

Paths are from the skill root. Old to new paths: `docs/path-map.md`.

**Structure**
- `kernel/` is now `core/`; `core/router.md` folded into `SKILL.md` (route table and per-stage load batches); `core/questions.md` and `core/detect.md` merged into `core/ask.md` (detection heading: Detect; one Look question); `core/research.md` is lazy; `modes/continue.md` folded into `SKILL.md` → Continue and `modes/tune.md` → Next screen.
- `_shared/*` lifted to the skill root (`craft/`, `direction/`, `references/`, `library/`, `markets/`, `variants/`, `quality/`); `quality/review-agents.md` is `quality/review/page.md` ("Page review").
- `design/<os>.md` and `apps/<type>/<os>.md` merged into one `platforms/<os>.md` per OS, plus `platforms/<os>.tokens.json` (W3C DTCG 2025.10, read by the probe in place of the old `json metrics` block) and lazy `platforms/<os>.preview.md` (device and window frames). Cross-platform framework table: `platforms/frameworks.md`.
- New default looks: `platforms/web.md` (web system default) and `platforms/email.md`, used when no style is named.
- `apps/_template/` replaced by `apps/placeholders.md` and repo `docs/adding-an-app-type.md`. Three tells files merged into `apps/tells.md`.
- New lazy files: `markets/details.md`, `craft/comfort-scanner.md`.

**Rules (conflicts C1-C24 settled; list in `docs/conflicts.md`)**
- One precedence ladder; market notes are level 6, references 7, catalog 8. The user store sets **Recommended** only.
- Contrast floor beats the default accent: a label on an accent fill is text (4.5:1, or 3:1 large text); the system tint stays for icons and fills with no text (3:1).
- Target floor: touch 44 pt iOS, 48 dp Android, 44 CSS px web under a coarse pointer, 24 CSS px under a fine pointer; pointer platforms use their own minimum; inline links exempt (`UX-F1`). `UX-H7` carries the macOS destructive-default exception.
- Stack threshold has one home (`core/rules.md` → Tiers), including 0 unrecorded soft tells in the first viewport of the pilot or primary screen.
- One fact notation (✓ · *(secondary)* · ◌); `[knowledge]` retired.
- Palettes: always 2-3 options, one **Recommended**.

**Lazy files**
- Build-time rules are in `core/build.md`; the look question is in `core/look.md` and the code scan list in `core/detect.md`.
- Case files load only in their case (`SKILL.md` → Load batches): `platforms/<os>-parts.md`, `-build.md`, `-changes.md`, `qt-styles.md`; `craft/icons-native.md`, `craft/components-native.md`, `craft/anti-slop-plan.md`, `craft/ux-principles.md`; `direction/palette-change.md`, `intake-gated.md`, `trends-research.md`; `references/lock-in.md`; `library/pilot.md`, `library/build.md`; `apps/web/motion.md`; `quality/gate-limits.md`, `gate-open.md`, `verify-drift.md`, `verify-native.md`, `review/page-later.md`, `review/fallbacks.md`; `templates/library-files-extra.md`; `apps/web/component-sheet-sync.md`.
- Wording follows `docs/STYLE.md`. Words loaded by a web sketch fell from about 46k to about 38k; the always-loaded core from 5.4k to 3.9k.

**Quality**
- Per-component review (`quality/review/component.md`, gate step 4b) beside the page review (4a), with prompt briefs in `quality/review/prompts/`.
- `platform-icon-leak` promoted from ◐ to Hard (idiom leakage), evals updated; its hint says the visual pass decides.
- Probe: web targets at 44 px under a coarse pointer (`TARGET.coarse`).
- Probe `--units`: per-unit crops, slices, contact sheets and `units.json` fingerprints.
- A `null` attr action now removes the attribute.
- `MOTION.web` holds web durations; `MEASURE.maxChBy.kde` holds the KDE line length.
- Email gets a gate section and a probe spec.
- Seeded-defect evals for component review.

**References**
- Tier-1 entry format (180-230 words) and tier-2 `references/brands/<slug>.tokens.json` for checked brands; `references/styles.md` (style clusters with tell risk); new entries (OpenAI, Perplexity, Slack, Discord, Warp, Superhuman, Mintlify, Kami, WIRED, Kumo, trading terminal, Nike, Starbucks, RED, WeChat, Ant Design, shadcn/ui); stale brand values fixed against owner sources.
- `docs/SOURCES.md` credits idea sources (open-design, VoltAgent, kami, tom-modern, Kumo, and the web and email default-look sources).

**Platform defaults (checked 2026-12-15; paths below are from before the move)**

Every platform file in `design/` was checked again on 2026-12-15 against first-party sources (Apple HIG Markdown pages, WinUI 3 source and the Windows docs repo, androidx Material 3 tokens, libadwaita, Breeze, Kirigami and Qt 6.12 source). Values that changed or were wrong are corrected, open items that the sources settle are closed, and what is still unconfirmed stays marked ◌.

**Changed**
- `design/ios.md`: iPhone Air, iPhone 17e and iPhone Duo inner screen sizes from Apple tech specs and App Store Connect; increased-contrast grays; computed contrast of every default accent on white (rule 22, only Indigo reaches 4.5:1); HIG rules for alerts, segmented controls, switches, sheets, font weights, 200% text and continuous corners; iOS 27 API renames for bar minimization, bottom accessories and toolbar priority.
- `design/macos.md`: pointer targets 28 × 28 pt by default and 20 × 20 pt minimum (HIG Accessibility; 44 pt applies to touch); the nine increased-contrast colors; menu bar 24 pt, inspector 270 pt, sidebar share, Mac Catalyst 77% scale; menu order with Format; touch-input guidance from the 2026-10-28 HIG update.
- `design/windows.md`: settled TeachingTip, CommandBar, Slider, NavigationView threshold (641), ContentDialog title, InfoBar title, Mica Alt fallback and Snap Layouts minimum width from WinUI source; added focus visual, 40 × 40 epx touch target, contrast-theme pairs, motion table, compact density, and ScrollBar, InfoBadge, AutoSuggestBox, date picker and TreeView rows.
- `design/android.md`: 48 dp touch target confirmed; label styles, navigation indicator color, chip, snackbar, tooltip and menu padding from androidx tokens; easing and duration tokens as the fallback where springs cannot run; window size classes 600 / 840 / 1200 / 1600 wide and 480 / 900 tall. The `json metrics` block follows the table.
- `design/gnome.md`: boxed-list rows, switch size, AdwClamp sizes and named stylesheet colors from libadwaita 1.10 source.
- `design/kde.md`: Kirigami units and radii, Breeze metrics rows and the KDE dialog button order from source.
- `design/qt.md`: Fusion, FluentWinUI3, Material and Basic radii and style selection per platform from Qt 6.12 source.
- `apps/mobile/` and `apps/desktop/` profiles brought in step with the design files.

## 3.1.3 — GitHub Pages follows the release

- **GitHub Pages:** sync the site's version with releases (#3).

## 3.1.2 — script coverage and automated releases

Installer and release scripts now have regression coverage. GitHub Actions tests changes and publishes a patch release after updates to main.

**Added**
- Script tests for installation, version increments, release commits and tags, and repeatable GitHub release publishing.
- GitHub Actions test workflow on Node.js 22 and 24, an automatic version-tag workflow, and a reusable release workflow with manual publishing for an existing tag.
- `scripts/test.sh`, `scripts/version.mjs`, `scripts/release.sh` and `scripts/publish-release.sh` for local checks and the release pipeline.

**Changed**
- Plugin manifests and the README version badge advance together in the release commit.
- Demo images refreshed.

## 3.1.1 — rendered checks and component sheet

The screen is the truth: checks judge what the rendered screen shows, after the cascade, not what the source says. Found from icon buttons that touched their edge: `.app button{padding:0}` (0,1,1) beat `.btn, .topic, .fab` (0,1,0), so icon buttons and topic chips had no side padding, unselected iOS topics lost their background, and the FAB had none; centered `flex:1` text buttons hid it, and an inline `bottom` beat the stylesheet.

**Added**
- Rule: `kernel/rules.md` → Screen is the truth (measurable spec, rendered checks, Cascade, fix the source with an override budget and a reason per kept override, honest report).
- Scanner: `cascade-floor` (Hard) when a reset, global rule or inline `style` beats a component rule and leaves a box under its padding floor; `cascade-override` and `inline-override` (◐); `layer-contrast` (◐, from `--measures`) for stacked layers with neither fill nor border at 3:1. `COMFORT` gains an `icon` row (visual inset of icon-only controls) and a `CONSIST` table (consistency tolerance).
- Probe kit `scripts/probe/`: in-page collector, runner (devices × themes × states with Playwright, or `--records`), seven checks (inset and balance, fit, target, contrast, consistency, floating, cascade), summary only (raw records deleted). Exit 3 and **Not checked on screen** when nothing renders. Template `templates/probe-spec.md`; per-app probes live in `.design-engine/probes/`.
- `design/ios.md` and `design/android.md`: a `json metrics` block for the probe, with `unconfirmed` fields. iOS button padding and height are not in Apple's text: padding is *(secondary)*, height ◌, both reported Soft until checked in the UI Kit or Simulator (Open items).
- Evals: four scanner cases (`evals/scanner/cascade/`) and a probe suite (`evals/probe/`). Existing counts unchanged.
- Component sheet (`apps/web/component-sheet.md`, template `templates/component-sheet.md`): once a web look is locked, one page `previews/components.html` shows every standard part in that look, each with its states (hover, focus, pressed, disabled, error, loading, empty) in light and dark. Also called a kitchen sink or UI style sheet; "pinboard" was not used because it means a mood board, made before the look exists. Built at pilot confirmation, kept in step by `tune`, read first by `review`. A catalog of 98 parts: 35 core on every sheet, surface packs that become core on application, commerce, content, marketing, AI chat and personal, and 10 left out with a reason (tour, speed dial, dock, knob, swap, signature pad, mockup, QR code, watermark, virtual scroller).
- `scripts/sheet-check.mjs`: catalog coverage, Components index coverage, states per part, the token block against DESIGN.md (light and dark), and forced states that share one selector with the real state. `--print-tokens` writes the token block from DESIGN.md. Exit 1 on a Hard finding.
- Evals: `evals/sheet/` with a sample sheet in step with its DESIGN.md (Gravity, a brewery tracker) and the same sheet after drift; prompt 44 and a component sheet score row.

**Changed**
- Gate: a probe step and a `probe` field in the score line; with no browser the report says **Not checked on screen** and never "passes" (replaces the old no-browser line).
- `verify.md` → Probe; native comfort is checked on the preview or on runner records, not trusted to platform controls.
- `tune`: fix the base layer first, override budget, one-line reason per kept override. `review`: probe step and base-layer findings first.
- `comfort.md`, `components.md`: padding, fit and inset judged on the rendered value.
- User store: final results only, never raw data; an `index.md` in every subfolder.
- Library, `sketch`, `tune`, `review`, `verify`, gate, handoff and the router name the component sheet: where it is written, when it changes, how it is checked (no stack count and no `multiple-primary` on the sheet).
- `components.md`: per-component rows for link, accordion, popover, breadcrumb, pagination, slider, file upload, alert, badge, card and steps, which the web flow used but had no rules for.
- Demos: seven new products replace the nine old ones (Hivecount, Platen Press, Gazetteer on web; Warpline and Tidemark on macOS, Windows and GNOME; Belay and Larder on iPhone, Android, iPad and Android tablet). New `gallery.png` and screenshots, each rendered and checked on screen; unused `assets/demo/thumbs/` removed. Old demos stay in git history.

## 3.1.1 — rule conflicts resolved

Rules that said different things in different files now say one thing. No new features.

**Changed**
- Gate (`_shared/quality/gate.md`): the two-loop limit covers Soft, ◐ and visual findings. Floor and Hard findings are never shown as a pass; one that needs the user is shown marked blocked.
- Icon sets: `mixed-icon-sets` is per target, as `_shared/icons.md` already said (anti-slop #8 said per product). A product with native targets and a web target records `icon-set: platform · web <set>`. Scanner: with `platform`, native previews are left out of the set count, and web files are still checked (before, `platform` switched the check off for every file).
- Touch targets: 44 × 44 on a coarse pointer is a floor in `apps/web/responsive.md` too, matching `kernel/rules.md` and `UX-F1` (it said "aim for").
- Line length: `apps/web/responsive.md` and `verify.md` cite the `MEASURE` table instead of their own 45–80 (the table starts at 40; `kernel/rules.md` → Limits).
- Font tell: Roboto on Android and Inter as a fallback in GNOME's stack are not the web-font tell. Scanner: `font-reflex` skips a font stack that starts with a platform system face.
- Brand layer: one definition, in `_shared/multi-target.md` (now with brand type for display moments and density among the platform's options); `design/README.md` and `direction.md` cite it.
- `settings.look`: with `reference` or `custom`, the bundle carrying that look is Recommended on native targets (`direction.md`, `_shared/references/index.md`), not the plain platform system.
- Look option 2: mirror's palette and closeness question rides in the direction-pick turn and the save offer waits for the pilot, so the new-design question budget holds and the closeness guard is not skipped.
- Unattended: an open native look is listed beside icon level and market in `kernel/rules.md` → Unattended, matching `kernel/questions.md` → Look.
- Icons: status icons with text are approved at every level, convention placements at every level except none (matches the Density table).
- Multi-target pilot: the check screen takes the place of the second screen, so the pilot stays at two.
- `templates/design-md.md`: `look` is for native targets only, and `range` is derived from the kind.
- `user-store.md` names the draft market note exception from `kernel/rules.md` → Unattended.
- Small fixes: `design/README.md` tags, GNOME density in `apps/desktop/app.md`, `_shared/references/index.md` points to `design/<platform>.md`, previews before the pilot (`library.md`, `verify.md`), Windows and KDE in the forms apply model.
- Evals: two scanner cases, `platform sets, web target` and `platform font stack` (fixture `evals/scanner/targets/`). Existing counts unchanged.

## 3.1.0 — native fidelity in previews

Previews and mockups of native screens look like the platform: the right device frame, native parts, native sizes, no overflow. Facts the skill lacks are looked up, not guessed. Each native platform gets a researched default look.

**Added**
- `design/`: the default look of iOS, Android (M3 Expressive), macOS, Windows (WinUI 3), GNOME (libadwaita), KDE (Breeze) and Qt, one file each, verified as of 2026-12-14. Each has sources, default rules, foundations, a control metrics table with a status and source per row (✓ verified, *(secondary)*, ◌ knowledge), the frame, icon and font licenses for previews, native parts and open items. `design/README.md` says how they apply and how to keep them true.
- Look question (`kernel/questions.md` → Look): asked once when a native project has no design rules and the user named no look. Native default (Recommended), a look the user points to, or one they describe. Saved as `settings.look`; unattended runs apply native as `[suggested]`.
- `apps/web/responsive.md`: every web screen works on phone, tablet and desktop small, medium and large. A device set from usage data and WCAG reflow (320, 360, 768, 1024, 1280, 1536, 1920, a 2560 check; `settings.viewports` overrides it), a `## Responsive` table per screen, default patterns per part (navigation, tables, forms, modals, panels, grids, media), large-screen rules (line length, spare width for structure), input rules (`pointer` and `hover`, `dvh`, safe areas). Web pilots show a preview sheet at four widths.
- Scanner: ◐ `vh-no-dvh`, ◐ `hover-only`, ◐ `fixed-wide-width`, and from measures ◐ `page-overflow` and ◐ `long-line`. `measure.mjs --viewports` loads the page at every width of the device set. New fixture `evals/scanner/responsive/` and a `responsive web` case. Evals 42–43 and a responsive web score row.
- `apps/desktop/qt.md`: Qt framework profile, loaded with each target's OS profile. Style per target (Native style in 6.12, Windows style by default, FluentWinUI3 opt-in, macOS native-drawn, iOS imitation, Material accent).
- `apps/mobile/devices.md`: named preview devices (`settings.preview-devices`), the geometry each frame needs and where to look it up, known rows with sources, each OS drawing only its own system parts, frames marked with `data-platform` and `data-device`. An unchecked frame says "approximate frame".
- `_shared/multi-target.md` → Native by default: each target draws a part its platform's way unless the user says otherwise, with a table of common iOS and Android pairs.
- `_shared/icons.md` → Per target and Previews: one native set per target (`icon-set: platform`), SF Symbols or a labelled stand-in in iOS previews, a glyph map for common meanings.
- `kernel/rules.md` → Research → Missing facts: source order (official docs, official kits and tools, first-party apps, secondary, then model knowledge tagged `[knowledge]`), with part of the budget kept for platform facts. Native by default in Defaults.
- `components.md` → Fit: every label has a planned wrap, ellipsis or room; padding and icon size stay fixed while the label grows.
- `_shared/quality/verify.md` → Preview frames; Rendered comfort now covers HTML previews of native screens.
- Scanner: `--platform web|ios|android` and the `TARGET` table; ◐ `rendered-target`, ◐ `content-overflow` (from `measure.mjs`, which now records targets with their hit area and overflow, takes `--width` and local files), ◐ `nowrap-no-overflow`, ◐ `platform-icon-leak`. New fixture `evals/scanner/preview/` and two `native preview` cases; existing counts unchanged.
- Evals 38–40 and a native fidelity score row.

**Changed**
- OS profiles point to `design/<platform>.md` for sizes, radii, type and frames, so each number lives in one place; the router loads both. Corrections from the research: SF Symbols 27, the App Store SDK rule (iOS 26 SDK since 2026-04-28), Expressive button icon sizes and the 64 dp short navigation bar, Pixel 11, no plain iPhone 18 and the iPhone Duo, Windows radius tiers, macOS window radius and motion claims removed, GNOME 51 / libadwaita 1.10, KDE Union and Ocean status, Qt row in `_shared/multi-target.md`.
- Detect reads the Qt Quick Controls style and the look signals.
- Research budget: about 10 searches and 6 fetches (was 8 and 5), the first 4 searches and 3 fetches kept for platform facts.
- `mixed-icon-sets` is not raised across targets when `settings.icon-set` is `platform`.
- Mobile tells and both OS files list frame, icon and sizing tells.

## 3.0.1 — keep existing layouts in place

A new screen or part inside an existing product keeps its shell, template and neighbours.

**Added**
- Detect harvests layout: the shell, breakpoints, container widths, grid, sticky regions and shared page templates. The inventory gains a Layout line.
- `modes/tune.md` → New screen: pick the sibling's template, decide the entry, then content and states. Scope names the slot and the layout boundary. A part that adds to the shell (navigation destination, global banner, sticky bar) spreads like a global token and checks the shell's capacity first.
- `modes/tune.md` → Baseline: captures before any edit, in a temp folder deleted after Verify. `_shared/quality/verify.md` → Layout drift compares after the build.
- `layout.md` gains Shell and Page templates (only templates two or more screens share). Screen files carry `template:`.
- `settings.breakpoints` and `settings.container` in DESIGN.md.
- Scanner: `measure.mjs --regions --scope`, `slop-scan.mjs --baseline`, ◐ `layout-drift` (numbers in the new `DRIFT` table), Soft `off-scale-breakpoint`. Native targets diff snapshot tests only.
- Alignment reviewer: a Layout fit step against one sibling screen at the narrowest and widest widths.
- Evals 35–37 and a `layout drift` scanner case.

**Changed**
- Router: with a design in place, a new screen is `tune` (or `continue`); `sketch` only when the user gives the area its own direction.
- Design-only previews of a new screen or part render inside the product's shell.

## 3.0.0 — intent router, kernel and app types

Breaking: skill internals restructured, no backward compatibility. Old mode aliases (`build-new`, `fix-part`, `clone`, `redesign`) and the `unconfirmed — review` status are gone. DESIGN.md project switches moved into a front matter `settings:` block.

**Added**
- `kernel/`: four files read every run. `router.md` reads intent first (mode, app types and targets, surface, variant, kind, scope), prints a route line and a load list. Nothing outside the list is read.
- `review` mode: critique or audit an interface as a report; no build, no writes.
- App types under `apps/`: web (profile, tells, archetypes, six surfaces), mobile (iOS, Android), desktop (macOS, Windows, GNOME, KDE), email. Each OS file now holds its own motion map and icon set.
- Multi-target products: one DESIGN.md with `settings.targets` and a platform mapping; pilot on the lead target plus one check screen (`_shared/multi-target.md`).
- `apps/_template/`: contract for a new app type; watch and TV listed as placeholders.
- Evals 28–30: review routing, multi-target, `tune · color` load size. Results template gains a routing column.
- Product kinds as open points: `apps/web/kinds.md` (11), `apps/mobile/kinds.md` (15), `apps/desktop/kinds.md` (12). Each kind lists what to ask, what to look up (official pages, then shipped products in the same category and market), what to watch for and whose Required context it borrows. Kinds never set a layout. The router reads one heading (`kernel/router.md` → Kind).
- Market detection: `kernel/detect.md` → Market signals reads product signals first, then time zone, OS locale or a stated location. No IP lookup, no geolocation, the raw signal is never saved. Every new design shows one Market line with its basis and global listed. A rejected market is recorded in `settings.market` and not suggested again from the same signal. New scope `tune · market`.
- Scanner `--tables` prints every taste-number table: `COMFORT`, `MEASURE`, and the new `MOTION`, `ICONS`, `SCRIPT`, `TEXT`.
- Evals 31–34: one kind per platform and a market rejection. Results template gains a kinds column.

**Changed**
- DESIGN.md: `status`, `library`, `targets`, `market`, `density`, `icon-set`, `icons`, `range`, `borders`, `text-direction` live in `settings:`. The Overview lines are gone. Screen files carry `range:` in front matter only. The scanner reads only these; eval fixtures updated.
- Rules stated once: floors, precedence, tiers, defaults, unattended and research budget in `kernel/rules.md`; detection and locking in `kernel/detect.md`; the brief stub and full brief are one template.
- Web branch files merged with their layout archetypes (one read per surface instead of two). Surface tells moved out of the generic catalog into `apps/<type>/tells.md`.
- Native brand files keep only the lesson and brand layer; tokens live in the OS profile.
- References index gains an app-type column. Cross-references use `file → Heading` instead of § numbers.
- UX rules drop citations and the sources column; rulings kept only when they change behavior.
- Instructions rewritten terse (short sentences, no ceremony); full sentences kept for floors, Hard rules, step order and text shown to users.
- Frontmatter description cut to about 300 characters.
- Nothing locks for good: a locked value is not re-asked, and the user can reopen it with `tune` or `reshape`. The market is never locked.
- Unattended runs never stop on the market: the suggestion applies as `[suggested]` and Build Notes list it as open. Provisional tags `[detected: <basis>]`, `[suggested]`, `[assumed]`, `[pending icon level]` are defined in `kernel/rules.md` → Origin tags.
- Floors are no longer listed as soft tells (low contrast, missing focus, ignored reduced motion, scroll-jacking). WCAG 2.2 AA is the only conformance target; a 2.1 citation is added when a contract names it.
- Scanner tiers follow the rules: invented proof is a floor, generic errors and div buttons are Hard. A Hard finding is waived only by a ledger line whose source is `user` or `locked`. `check.mjs` expects 17 floor, 27 hard, 46 soft in the source run.
- Regulated products stay Safe as **Recommended**; Bold applies only when the user names it, with its cost. Palette changes keep 3–5 options as the one exception to 2–4.
- Taste numbers for motion, icons, CJK reading and text expansion moved from prose into scanner tables; rule text cites the table. The stack threshold lives only in `kernel/rules.md` → Tiers. Catalog lines name their scanner ids.
- Router load lists match each mode's steps. Previews, mirrored references and trend snapshots follow `settings.library` and the user store. One screenshot matrix, in `_shared/quality/verify.md`.
- Option catalogs no longer offer choices that break a rule (preselected recurring gifts, countdowns without real data, an iOS FAB).

## 2.8.0 — adaptive creativity, persistent icons and market options

**Added**
- Safe, Distinct and Bold creative ranges by surface. Bold adds an outlier and a motion signature without changing standard task flows.
- Project `Icons:`, `Range:` and `Borders:` settings, icon tokens and component slots. The scanner checks missing glyphs, strict row dividers and range-specific stacks.
- A sourced Vietnam starter note and behavior checks for all six markets. Location can suggest a market but never selects one.

**Changed**
- Five modes: sketch, tune, mirror, continue and reshape. Old requests and saved names still work. Reshape preserves selected slots; mirror waits for palette and closeness, not a save decision.
- Overflow intent stays open. Inferred habits require consent. Platform, market, reference and trend research share one budget.
- An unanswered market blocks only when the detected country is Recommended. When global is Recommended, global is the `[default]` and the local option stays listed, so unattended B2B and SaaS runs continue.
- Reviewers, the handoff and the library tree name the icon level, its exceptions and component slots instead of a per-screen "confirmed Icon Plan".
- The scanner reads a screen's own range: `--screen <screens/name.md>` takes its `Range:` (front matter `range:` or a `Range:` line), and `--range safe|distinct|bold` overrides it for one run. Precedence: flag > screen file > DESIGN.md > distinct. JSON output adds `range` and `rangeFrom`.
- Fixed a sentence in `design-md-template.md` where the Overview settings had been pasted into the ledger's waiver description.

**Evals**
- Prompts 21–27 cover range, icon inheritance and preservation, competitor references and market recommendations.
- The missing-glyph fixtures bring the source run to 13 floor, 29 hard, 48 soft, 16 calibrating, 7 waived and 3 stacked. Measures bring calibrating to 21 (20 compact). In the focused runs, strict catches four authored dividers; Bold flags only the four-tell stack. All four icon levels have location checks. Three range cases (screen file, flag, flag over a Bold project) bring `check.mjs` to ten cases.

## 2.7.2 — demo gallery

- One optimized square PNG combines all 23 demo screenshots.
- A dedicated screenshot index links to every full-size render.
- Updated the full HTML demo resource download.

## 2.7.1 — easier on the eyes, and fewer clashes between rules

2.7.0 left a few rules contradicting each other, and nothing in the skill said how roomy a screen should be. 2.7.1 settles the clashes and adds comfort as a checked property: the rules say what to keep, and the scanner measures the built result after the build, so the numbers live in one table instead of in prose.

**Added**
- **`comfort.md`**: one density scale (`compact`, `regular`, `comfortable`; `regular` is the web default), the comfort principles (space from the scale, space inside components on every side, grouping shown by space, text size and leading that fit the level, no pure black on pure white, survives the user's own text settings), and how the scanner checks them. It holds no taste numbers.
- **Scanner `COMFORT` table**: the only place the comfort numbers live, one row per density level, starting values tuned by the evals. `MEASURE` holds the readable-measure range the same way.
- **Calibrating (◐) scanner rules**: `tight-padding` (a box component with too little space on any side, zero padding on a box, or a lopsided card; web, SwiftUI, Compose, Flutter), `small-text`, `tight-leading`, `pure-black-white`, and `group-gap` (needs the rendered page). Findings report the measured value, the expected value, and the level used. New rule `UX-S13`.
- **`Density:`** on DESIGN.md's second Overview line (next to `Market:` and `Icon set:`). The scanner reads it; no line means `regular`. `--density <level>` overrides it for one run.
- **`scripts/measure.mjs`** and `--measures <file>`: collects computed padding, size, leading, colors, and group gaps from a rendered page (Playwright, already used by the checks) and feeds them to the scanner. `verification.md` §8 runs it; §3 gains the WCAG 1.4.12 text-spacing override test.
- **Density switch**: a later change of level runs as a `fix-part` scoped to density, like a color-only change (`modes/fix-part.md`); the user store may make a level the Recommended option, only inside the posture's and market's range.

**Changed (rule clashes settled)**
- **One precedence ladder** in `SKILL.md`: floors > Hard rules (lifted only by an explicit user instruction naming the pattern; a ledger entry, a reference, or a reason in the brief never lifts one) > user instruction > locked design > platform profile > chosen reference > catalog default.
- **Row dividers**: separators between the rows of a table, list, or menu are structural and no longer a `one-sided-divider`; decorative one-sided rules stay Hard. The line that let a project waive `one-sided-divider` by recording an exception is gone. The scanner reads the element or selector the border sits on.
- **Target size**: 24 CSS px everywhere on the web, and the touch size on a coarse pointer (`@media (pointer: coarse)`); `UX-F1` and the accessibility floor say the same.
- **Text size and measure**: the 14 px figure and the 45–75 and 60–75ch ranges are out of the prose. `UX-S7`, the catalog tell, and the layouts point to the scanner's tables.
- **Heading depth**: `UX-S3` counts levels below the page title (h2–h4), which is what the scanner already checked.
- **Web settings**: grouped fields share one Save with unsaved changes protected; a single toggle applies at once with a saved state (`platforms/web.md`, `layouts/application.md`, `forms.md`).
- **Hover actions** also show on focus and on touch (`layouts/ecommerce.md`, `platforms/web.md`). The inbox zero-state says what is done and offers the next action in a quiet tone.
- **Question budget**: the archetype shortlist (2–4, one Recommended) rides in the routing question, which now holds at most four decisions; the rest are stated defaults. Hero format, navigation style, and density are bundle details or craft defaults, not turns. An archetype that departs from the platform's skeleton is offered with its cost (`UX-H12`) and is never Recommended for a standard task.
- `UX-S11` uses the three levels; `direction.md`, `shared-intake.md`, `component-checklist.md`, `design-md-template.md`, `library-templates.md`, `review-agents.md`, and `slop-gate.md` follow. The description stays at 1,019 characters.

**Evals:** `check.mjs` now runs three cases (source only, with `measures.json`, and at compact density). Source counts: floor 13, hard 29 (was 27: the decorative header rule and the `border-x` nav that a ledger exception used to hide), soft 35, calibrating 16 (was 5), waived 7. Prompt 20 (a back-office table, then "make it denser") and a `comfort` score field; the five new rules join the calibrating table.

## 2.7.0 — icons that earn their place, current trends, markets, and a memory of your taste

Through 2.6.0 icons had only scattered rules, the built-in catalogs could age without notice, every product was designed as if for one global audience, and nothing a run learned survived it. 2.7.0 adds an icon system with a confirmation step, a filtered trend check, target markets, and a user store at `~/.design-engine`.

**Added**
- **`iconography.md`**: when an icon earns its place (convention, recognition at speed, status, scanning, space), the platform sets (SF Symbols, Material Symbols, Fluent, Adwaita symbolic, Breeze) and one web set per direction bundle matched to its type and shape, sizes from the type ramp, icon-only rules, selected states by fill, icon motion as feedback only, RTL mirroring, custom glyphs only on request, and the **Icon Plan**: every optional placement shown as one table in the pilot's confirmation question (no extra turn), new placements in `fix-part`'s scope question, platform-required and locked icons never asked, unattended runs build with approved icons only.
- **`trends.md`**: when research runs (no style given; or a named style, to find its current form without replacing it; never on a confirmed library), source tiers (standards, shipped products, trend articles as warnings only), a five-step filter against the slop waves, two independent sources per finding, a budget of about 5 searches and 3 fetches, and a dated December 2026 snapshot.
- **`markets.md`** and starter notes **`markets/ja-jp.md`, `zh-cn.md`, `ko-kr.md`, `de-de.md`, `en-gb.md`**: the target market is read from signals about the product, never from the user's location; US English is the global default. A **Market** line on the brief stub (script, direction, density range, color meanings, sign-in and payment, legal floor) feeds the bundles, copy, icons, and the accessibility target. Other markets are researched when needed and saved to the user store.
- **`user-store.md`**: `~/.design-engine` (or `$DESIGN_ENGINE_HOME`) with `memory.md` (habits by scope: always, by app type, by market, by situation, never, open), `index.md`, and entries for styles, trends, markets, icon sets, and saved references, each with the same front matter (`kind`, `app_types`, `tags`, `market`, `status`, `verified_as_of`, `sources`). Read after project detection, only matching entries opened. Writes are automatic and listed at the end of each response with an undo line. Memory sets the Recommended option among those the precedence allows and never lifts a floor or a Hard rule.
- **Rules:** floor `UX-F4` (every control has an accessible name), Hard `UX-H13` (navigation keeps the labels its platform expects), Hard tell 8 (mixed icon sets), Soft tells `icon-reflex` (Lucide by reflex) and **cultural costume** (national symbols, festival motifs, or faux-script type as decoration).
- **Scanner:** floor `icon-no-name` (web, Compose, Flutter), hard `icon-only-nav` (web bottom nav, Compose, SwiftUI, Flutter) and `mixed-icon-sets` (project-level, web imports and class prefixes), soft `icon-reflex` (reads DESIGN.md's `Icon set:` line) and `rtl-physical` (on when DESIGN.md's `Text direction:` names rtl).
- **Slop gate tests 14–15** (icons, market); review agents check icon sets, icon-only controls, the Icon Plan, cultural costume, and the Market line.
- **Evals:** icon and RTL fixtures; prompts 16–19 (an all-day editor toolbar, an Osaka delivery app, a German checkout, a run with a seeded user store); score fields for icons, market, trends, and case 19.

**Changed**
- `SKILL.md`: Step 0 reads the user store and settles the target market; step 4 adds the Market line and the trend check; step 5 bundles carry an icon set on the web; step 10 shows the Icon Plan with the pilot; step 11 saves to the user store. The accessibility floor names `UX-F4` and a market's legal floor. The description stays under 1,024 characters (1,019).
- `direction.md`: icon set is a bundle slot on the web; icon placement and the market are not bundle axes; the market can narrow the density range; the pre-check covers trend rejections, cultural costume, color meanings, and icon reflex.
- `anti-slop.md`: Market line on the stub and brief; trend findings join the Rejected line; plan check step 8 (icons and market).
- **Brand files:** all 45 carry a `Verified as of:` line (`never — stored snapshot, last edited <date>`), and `design-references.md` gains a staleness rule that runs the lock-in refresh whenever web tools are available.
- **Clone mode** saves references to `~/.design-engine/references/`, outside the skill folder, so updates never erase them. References saved in `references/brands/` by earlier versions still load.
- `design-md-template.md`: Overview's second line holds `Market:`, `Icon set:`, and `Text direction:`, which the scanner reads. `library-templates.md` adds the `iconography.md` template with the confirmed Icon Plan.
- `design-library.md`, `shared-intake.md`, `modes/fix-part.md`, `component-checklist.md`, `output-contract.md`, `motion.md`, `ux-principles.md`, `review-agents.md`, `slop-gate.md` follow the new rules.

**Evals:** `check.mjs` expects floor 13 (was 9: four `icon-no-name`), hard 27 (was 22: four `icon-only-nav`, one `mixed-icon-sets`), soft 35 (was 31: one `icon-reflex`, three `rtl-physical`).

## 2.6.0 — usable, not just distinctive

Through 2.5.1 the skill made designs specific, but nothing checked that they were self-evident, scannable, and forgiving. 2.6.0 adds a UX layer distilled from the classic usability canon (Krug, Nielsen/NN/g, Norman, Shneiderman, Tognazzini, Laws of UX, *About Face*, Refactoring UI, Wroblewski, Redish, Saffer, Brignull, Walter), splits the single fresh-eyes review into three isolated reviewers, and widens the scanner to the Hard tells it could not see.

**Added**
- **`ux-principles.md`**: 18 principles with a one-line test each, rulings where the canon disagrees (Miller's 7±2, Hick, disclosure vs. recognition, disabled-until-valid, habit loops vs. deception), and the rule table: floor `UX-F1`–`F3`, Hard `UX-H1`–`H9` and `UX-H12`, Soft `UX-S1`–`S12`. Five rules are **calibrating** (◐): reported, never counted, until the evals promote them.
- **Skeleton, composition, skin.** The skeleton (navigation, standard flows, forms, dialogs, back, settings) follows convention; composition is where the silhouette test applies; skin carries the product. Convention vs. cliché: a convention is relied on to operate the UI, a cliché is only recognized.
- **`review-agents.md`**: three isolated reviewers (anti-slop, UX lens, context alignment) with fixed inputs, procedures, triggers by what changed, P0–P3 severity, merge rules, and the **evidence rule**: an agent's Hard finding needs a rule ID, the element, and a screenshot region, or it drops to P2 *unevidenced*.
- **`forms.md`**: ask less, persistent visible labels, input types and `autocomplete`, tolerant formats, validation on blur for high-error fields only, errors next to the field that keep input, one primary action, long flows that never lose work, the platform's settings apply model.
- **Floor: no false persuasion** (`UX-F3`) in `SKILL.md` hard floors: fake or reset-on-reload countdowns, invented scarcity or activity, late costs, pre-checked consent, disguised ads. Nothing lifts it.
- **Hard tell 7: manipulative patterns** (`UX-H9`): confirmshaming, cancellation harder than sign-up, trick wording, undismissable nags. Lifted only by an explicit user instruction.
- **Brief lines** Tasks (goal and top 3 tasks by frequency), Posture (sovereign, transient, occasional; expertise), Conventions (skeleton kept, skin slots). The ledger gains a Conventions block.
- **`## UX conventions`** in every platform profile: wayfinding, signifiers, dialog button order (macOS and GNOME affirmative trailing; WinUI and KDE affirmative first; Android confirming action last), destructive style, undo, settings apply model, shortcuts, feedback.
- **Slop gate tests 9–13**: trunk test, clickability map, hierarchy on blurred and grayscale copies (derived from existing captures, no new renders), color independence, error and empty states. The score line gains floor, trunk, clickability, and one field per agent.
- **Verification**: feedback timing under a throttled network, and a failure walk (submit empty, invalid, valid; one destructive action; back mid-task; one offline action).
- **Scanner tiers** `floor` and `cal`, and 21 rules: floor `small-target`, `color-only-state`, `fake-urgency`, `preticked-consent`; hard `placeholder-label`, `confirmshaming`, `hidden-at-rest`, `one-sided-native` (SwiftUI overlays, Compose `drawBehind`, QML rectangles, Flutter `Border`), `fake-glass-native`, `idiom-leakage` (GTK menubar); soft `multiple-primary`, `vague-link`, `generic-error`, `div-button`, `input-type-missing`, `keystroke-validation`, `off-scale-spacing` (reads DESIGN.md spacing tokens), `heading-depth`; calibrating `measure`, `happy-talk`, `wall-of-text`. Floor findings ignore the ledger; an inline `slop-ok: <id> — <reason>` only records a detector false positive. `--json` reports `floor` and `calibrating`; exit 1 on any floor or Hard finding.
- **Evals**: UX fixtures for the scanner, prompts 13–15 (checkout, settings with delete, onboarding form), score fields for floor, trunk, UX Hard with evidence, states, agents, and calibrating rules, the calibrating promotion rule, and `evals/results/TEMPLATE.md`.

**Changed**
- `SKILL.md`: the description is 949 characters, back under the 1,024 limit (it was 1,084). The routing question carries top tasks, and posture when the core doesn't settle it; the 3-turn budget is unchanged. Precedence covers `UX-S*` and `UX-H*`. Baselines add color independence, pending and closure states, feedback limits, undo, and never losing work.
- `anti-slop.md`: Tiers gain a Floor row and cover the UX rules. Idiom leakage covers an unconventional skeleton inside one platform that the user did not pick (`UX-H12`). The silhouette test changes composition, never the skeleton. The plan check gains step 7, the UX plan check.
- `direction.md`: the posture bounds the density axis; for sovereign tools, bundle diversity comes from hue, type, and shape. Bundles never vary the skeleton, and sample pages meet the floor.
- `slop-gate.md` §4 points to `review-agents.md`; the anti-slop reviewer replaces fresh-eyes.
- `component-checklist.md`: signifier, feedback, destructive-variant, and hierarchy rows; pending, success, and disabled-with-reason states; a Form row; a Data views section.
- `copy.md`: headings and labels front-loaded, no happy talk, meaningful links, errors that keep input, confirmations that repeat the verb, neutral declines; new tells `vague-link`, `generic-error`, `happy-talk`, `confirmshaming`.
- `motion.md`: every Motion Map row is a microinteraction with a trigger, a rule, and feedback.
- `shared-intake.md`, `output-contract.md`, `design-library.md`, `design-md-template.md`, `library-templates.md`, `modes/fix-part.md`, `modes/clone.md`, and the core branches follow the new rules and agents.

**Mapping from the source research**: UX-H10 (target size) and UX-H11 (color-only state) were already in the accessibility floor and became `UX-F1` and `UX-F2`. The false half of UX-H9 became the floor `UX-F3`. UX-H12 lifts only by the user's pick, not by a reason in the brief. "Click here" is Soft (`vague-link`), not Hard.

## 2.5.1 — ask less before the pilot

2.4.1 and 2.5.0 added questions and checks, and a new design could take up to six question turns before the user saw a pilot. 2.5.1 settles the whole look in one pick, and grounds every option before it is offered.

**Added**
- **Direction pick** (`direction.md`): one question turn settles every open visual slot. Three bundles, each a coherent answer (reference lesson, palette, type, shape and density, signature idea) grown from a different reading of the subject's world, each shown as a card and a sample page. The user picks one, mixes them, or picks two to see as pilots. Theme strategy and the remaining intent decisions ride in the same turn. Locked slots stay identical across bundles. With one open slot, the bundles are that slot's options (palette options when only color is open).
- **Bundle pre-check**: each bundle passes a light plan check (no Hard tell, none of the stub's rejected defaults or their next defaults, at most 2 soft tells, no wave pairs) and a scanner run on its sample page before it is offered.
- **Brief stub** (`anti-slop.md` → Brief stub): subject world, job, rejected defaults with their next defaults, and 2–3 readings, written at Ground before any option is offered. Every reference, palette, and bundle is checked against it.

**Changed**
- `SKILL.md` workflow: step 4 is "Ground and brief stub", step 5 is the direction pick, step 6 locks the pick, step 7 interviews only what is still open, step 9 completes the stub into the full brief. A new design reaches its pilot in three question turns at most.
- The pilot no longer asks "two directions or one?". Two directions come from picking two bundles; "a different direction" returns to the direction pick and never re-offers the rejected bundle.
- `palette.md`: in a new design each bundle carries one palette; the standalone 3–5 options run when color is the only open slot, and for palette changes. The color tell check reads the brief stub, fixing a rule that pointed at a brief not yet written.
- `design-references.md`, `shared-intake.md`, `existing-design.md`: references, composition, density, and type are offered inside bundles in a new design; asked directly only for what the pick leaves open.
- `anti-slop.md` plan check runs twice: a light pass per bundle, the full pass on the picked direction and brief. A generic direction reopens the direction pick.
- DESIGN.md Overview records the picked bundle on a `Direction:` line; the Colors `Source:` line names the bundle.
- Evals score question turns before the pilot and bundle diversity; the release bar requires 3 turns or fewer on new-design runs.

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
