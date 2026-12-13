# Iconography

Verified as of: 2026-12-12 · Current: SF Symbols 8 (27 generation), Material Symbols (variable), Segoe Fluent Icons / Fluent System Icons, Adwaita symbolic, Breeze.
Official sources: https://developer.apple.com/sf-symbols/ · https://developer.apple.com/design/human-interface-guidelines/sf-symbols · https://developers.google.com/fonts/docs/material_symbols · https://m3.material.io/styles/icons · https://learn.microsoft.com/windows/apps/design/style/segoe-fluent-icons-font · https://github.com/microsoft/fluentui-system-icons · https://developer.gnome.org/hig/guidelines/ui-icons.html · https://develop.kde.org/hig/ · https://www.w3.org/WAI/WCAG22/Understanding/non-text-content

Use one set with predictable placements across screens. Read when a bundle, screen or component places icons.

## 1. When an icon earns its place

Place an icon only when at least one of these holds:

1. **Convention.** The platform or the category relies on it: back, close, search, share, overflow, tab bar and navigation bar destinations, window controls, a cart. Users would be slower without it (`anti-slop.md` → Convention or cliché).
2. **Recognition at speed.** A repeated action in a sovereign tool, a toolbar, or a dense list, learned once and hunted for many times (bold, filter, sort, refresh).
3. **Status that must survive color.** Error, warning, success, and info next to their text (`UX-F2`).
4. **Scanning aid.** A leading glyph that tells kinds of object apart in a list or menu (file types, channel types), when the kinds really differ.
5. **Space.** An icon-only control where a label will not fit, and the action passes §4.

Leave it out when:

- it repeats the word beside it with no scanning gain (an icon on every settings row, a bolt next to "Fast");
- it decorates a feature list or a heading (three icon cards, icons in rounded tiles: soft tells);
- the concept has no shared glyph ("AI", "insights", "growth"): a sparkle or a rocket is a tell, not a meaning;
- the set has no honest glyph for the object, and a near miss would mislead.

Leaving out an icon that items 1–3 call for at the project level is a gap, not restraint (`icon-missing`, Soft). For items 4–5 only: when in doubt, the word wins.

## 2. Pick the set

**Native targets** use the platform set. It is fixed and **Recommended**, like the platform system (`design-references.md`).

| target | set | notes |
|---|---|---|
| iOS, iPadOS, macOS | SF Symbols | follow the text weight and text style (`.font`, `.imageScale`); rendering modes monochrome, hierarchical, palette, multicolor; variable values for levels. Licensed for Apple platforms only: never ship SF Symbols on the web, Android, or Windows. |
| Android | Material Symbols | variable axes fill, weight, grade, optical size. Pick one style (outlined, rounded, sharp) for the whole product. |
| Windows | Segoe Fluent Icons (system font, not redistributable); Fluent UI System Icons (MIT) when bundling | Regular at rest, Filled when selected. |
| GNOME | Adwaita symbolic icons (`*-symbolic`, 16 px) | recolored by the theme; app-specific symbolics drawn in the same style. |
| KDE | Breeze through theme icon names (`Kirigami.Icon`) | follow the user's icon theme; never bundle a replacement theme. |
| Web | one set per project, carried by the direction bundle | below |

**Web, when the project has no set.** Each direction bundle names one set, matched to its type and shape (`direction.md` §2):

- **stroke** close to the body text's stem weight at the icon's size: a 1.5 px stroke at 20 px reads with a 400–500 weight text face; heavier type wants a 2 px stroke or a filled style;
- **corners and terminals** follow the shape scale: rounded joins with a rounded radius scale, mitred joins with a square one;
- **a filled companion** exists when selected states need one (§5).

Open sets and their character (license in brackets; confirm it before shipping):

- Material Symbols (Apache 2.0): variable fill, weight, grade, and optical size; the broadest coverage.
- Phosphor (MIT): six weights including duotone; friendly, wide coverage.
- Tabler (MIT): 2 px stroke, technical, wide coverage.
- Heroicons (MIT): outline, solid, and mini; a small, tight set.
- Fluent UI System Icons (MIT), Carbon icons (Apache 2.0), Iconoir (MIT), Remix Icon (Apache 2.0), Radix Icons (MIT, 15 px grid, small set).
- Lucide (ISC): a good set, and the shadcn default. Used with no reason it is the icon version of Inter (`icon-reflex`, Soft). Recorded on DESIGN.md's `Icon set:` line with a reason, it is a choice.

A locked design, or a chosen reference with its own set (Carbon, Polaris, Primer Octicons, Spectrum, Atlassian, Gestalt), uses that set. A brand's proprietary set is never copied into another product (`SKILL.md` → Privacy and accuracy).

**One set per project.** Two sets in one product (a Heroicons toolbar beside Phosphor menus) is a Hard tell (`mixed-icon-sets`). Not counted as a second set: icons drawn by native controls themselves, third-party logos used per their brand guidelines (sign-in buttons, payment marks), flags, and file-type artwork. A second set lifts only on an explicit user instruction, recorded in the ledger.

## 3. Size, stroke, alignment

- **Sizes come from the type ramp.** One icon size per text size it sits beside, for example 16 px with 13–14 px text, 20 px with 15–16 px, 24 px with 18–20 px. Native targets use the platform sizes: SF Symbols follow the text style; Material 24 dp with 20, 40, and 48 dp optical sizes; Fluent 16, 20, 24; Adwaita 16.
- **One stroke per size.** Never scale a 24 px drawing down to 14 px with its stroke: use the set's smaller size or optical-size axis.
- **Optical alignment.** Center the icon on the cap height of the text beside it, not on the line box. The gap to the label comes from the spacing tokens.
- **Color.** An icon takes its label's text color. Status icons use the status role and keep their text. An accent color on every icon is decoration.
- **Hit area.** The icon's size is not the target size: icon buttons reach `UX-F1` with padding.

## 4. Icon-only controls

An icon stands alone only when all of these hold:

- the glyph is conventional for the action on this platform (close, search, more, share, back, add, play and pause), or the posture is sovereign and the control sits in a toolbar the user learns;
- it has an accessible name (`UX-F4`, Floor, scanner `icon-no-name`): `aria-label` or visually hidden text on the web, `accessibilityLabel`, `contentDescription`, `AutomationProperties.Name`, `tooltip-text` or an accessible label in GTK, `Accessible.name` in QML;
- on pointer platforms it shows a tooltip with the same name, plus its keyboard shortcut when it has one;
- it is not destructive, or its confirmation names the object (`UX-H7`).

**Navigation keeps its labels** where the platform expects them (`UX-H13`, scanner `icon-only-nav`): iOS tab bars, Android navigation bars, and bottom navigation on the mobile web always show labels. A desktop or web rail may go icon-only only when it expands to a labeled state, every item has a tooltip, and the posture is sovereign.

## 5. States

- **Selected:** outline becomes filled (Material Symbols `FILL 1`, the SF Symbols `.fill` variant, Fluent Filled), together with the platform's selection indicator. Never color alone (`UX-F2`).
- **Toggles** (mute, bookmark, pin) swap the glyph and the accessible name together.
- **Disabled** is the control's disabled state, not a grey icon on a live control.
- **Pending:** a spinner replaces the icon at the same size, and the button keeps its width.

## 6. Motion

An icon moves only as feedback for the action that touched it, at motion level 1 (`motion.md` §1): SF Symbols `symbolEffect` (bounce on tap, replace for a state change, draw on and off for appear), a Material Symbols fill or weight transition, or a short CSS transition on the web. Never loop an icon at rest, never animate every icon on hover, and under reduced motion the glyph changes instantly.

## 7. Direction and culture

- **RTL.** Mirror glyphs that show direction or order: back and forward arrows, send, list indent and outdent, text alignment, progress and slider direction. Don't mirror media controls (play, rewind, skip follow tape direction), clocks and timers, objects with no direction (camera, phone), digits and Latin text inside a glyph, and logos. When the set marks which glyphs mirror (SF Symbols localized variants, Material Symbols' RTL flag), follow its metadata instead of guessing.
- **Metaphors are local.** A mailbox, a piggy bank, a hand gesture, a floppy disk, or a currency sign read differently across markets. Check the active market note (`markets.md`) before a culture-bound glyph, and prefer the word when unsure.

## 8. Custom icons

Never hand-drawn by default: rough hand-coded SVG is a tell. Use the closest honest glyph from the set, or the word. A custom glyph is drawn only when the user asks, on the set's own grid, stroke, corner, and optical size (on Apple, from the SF Symbols custom symbol template), and its file is recorded in `iconography.md`.

## 9. The Icon Plan

Derive the plan from §9a and each component’s `## Icon slots` (`library-templates.md`). Show only slots that meet their minimum density and apply to this variant. Use `{icons.<name>}` to look up the glyph ID in DESIGN.md. Apply confirmed exceptions last, without breaking platform or accessibility requirements. Confirm the level and exceptions, not every placement on every screen.

**Already approved** (never asked, tagged `[platform]` or `[locked]`):

- icons the platform requires: back or up, close in modal chrome, window controls, the search field's glyph, tab bar and navigation bar glyphs on iOS and Android (they keep labels), icons that native menus and controls draw themselves;
- placements a locked design already settled (an existing toolbar keeps its icons);
- status icons paired with text, and convention placements (§1 item 1) at every level except none.

**Pilot example** (show the derived table, including exceptions):

```text
Icon plan — Orders · Icons: balanced · Phosphor regular, 20 px beside 15 px text
| # | where             | icon                  | why          | label                               |
| 1 | toolbar · filter  | Funnel                | recognition  | keeps its label                     |
| 2 | toolbar · export  | DownloadSimple        | recognition  | keeps its label                     |
| 3 | row · status      | CheckCircle / Warning | status       | keeps its text                      |
| — | sidebar items     | none                  | labels scan well alone | —                         |
```

**Recommended:** confirm this level for the project. The user may change levels or edit exceptions by row. “No optional icons” sets none.

Where it is asked:

- **Direction pick:** render the set at the Recommended level as “icon preview”. No approval implied.
- **Pilot:** confirming the table confirms the level and exceptions. Record `Icons:` beside `Icon set:` on Overview line two, exceptions in the foundation and reusable slots in component files.
- **Continue / tune:** inherit level and slots without a question. Derive slots for new components. Ask only for placements outside the level in the scope question. For older libraries infer from locked placements and preserve them; the scanner fallback is not consent.
- **Unattended:** build settled work normally with a confirmed level. Without one use Recommended placements, flag `[pending icon level]` in Build Notes and deliver the open question. Never mark the level confirmed.
### 9a. Icon density

| Level | Cumulative placements | Recommended for |
|---|---|---|
| none | platform-required and status with text only | reading, editorial, email |
| essential | + convention (§1.1) | marketing, occasional use, forms |
| balanced | + recognition at speed (§1.2) and scanning different kinds (§1.4) | apps, dashboards, desktop tools, mobile utilities |
| rich | + icon-only where space requires it (§1.5 and §4) and meaningful leading menu glyphs | sovereign editors and pro tools |

Choose one project level from core and posture. `memory.md` can shift the recommendation one step. A locked placement survives level changes unless explicitly reopened. For reshape use `modes/reshape.md`.

## 10. Checks

| rule | tier | detect |
|---|---|---|
| icon-only control with no accessible name | Floor `UX-F4` | `icon-no-name` (web, Compose, Flutter) + visual pass |
| two icon sets in one project | Hard | `mixed-icon-sets` (web imports and class prefixes) + visual pass |
| icon-only navigation where the platform expects labels | Hard `UX-H13` | `icon-only-nav` (partial) + UX lens |
| emoji as icons | Hard | `emoji-icon` |
| a set used by reflex (Lucide with no `Icon set:` record) | Soft | `icon-reflex` |
| stock feature icons, a sparkle for AI, icons in tiles | Soft | `lucide-five`, `sparkle-ai`, visual pass |
| outside the level or component slots without an exception | P1 (context alignment) | `review-agents.md` §3 |
| missing an expected glyph | Soft, P2 | `icon-missing` (web, SwiftUI, Compose, Flutter heuristics) + visual pass |
