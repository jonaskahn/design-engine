# Icons

Contents: When an icon earns its place · Set · Size and alignment · Icon-only · States · Motion · Direction · Custom · Density · Plan · Checks

One set, predictable placements across screens. Read when a bundle, screen or component places icons. The native set, sizes and rendering per OS: the profile's `Icons` section.

Verified as of: 2026-12-12. Sources: https://developer.apple.com/sf-symbols/ · https://developers.google.com/fonts/docs/material_symbols · https://learn.microsoft.com/windows/apps/design/style/segoe-fluent-icons-font · https://github.com/microsoft/fluentui-system-icons · https://developer.gnome.org/hig/guidelines/ui-icons.html · https://develop.kde.org/hig/ · https://www.w3.org/WAI/WCAG22/Understanding/non-text-content

## When an icon earns its place

Place one only when at least one holds:

1. **Convention.** The platform or category relies on it: back, close, search, share, overflow, tab and navigation bar destinations, window controls, a cart.
2. **Recognition at speed.** A repeated action in a sovereign tool, toolbar or dense list: bold, filter, sort, refresh.
3. **Status that must survive color.** Error, warning, success, info, next to their text (`UX-F2`).
4. **Scanning aid.** A leading glyph that tells really different kinds of object apart (file types, channel types).
5. **Space.** Icon-only where a label won't fit, and the action passes Icon-only below.

Leave it out when:
- it repeats the word beside it with no scanning gain (an icon on every settings row, a bolt next to "Fast");
- it decorates a feature list or a heading (three icon cards, icons in rounded tiles);
- the concept has no shared glyph ("AI", "insights", "growth"): a sparkle or rocket is a tell, not a meaning;
- the set has no honest glyph, and a near miss would mislead.

Leaving out an icon that items 1–3 call for at the project level is a gap, not restraint (`icon-missing`, Soft). For items 4–5: when in doubt, the word wins.

## Set

### Native targets

Native targets use the platform set, fixed and **Recommended** (profile → Icons).

### Per target

A product with several native targets uses one set per target, never one set on all of them: SF Symbols on Apple targets, Material Symbols on Android, Segoe Fluent Icons or Fluent UI System Icons on Windows, Adwaita symbolic icons on GNOME, Breeze Icons on KDE. Each set's license and preview stand-in: `platforms/<platform>.md` → Icons and fonts in previews. Qt resolves icons per target through `QIcon::fromTheme` and `QIcon::ThemeIcon`: keep that, never one bundled set on every OS (`platforms/qt.md`). Record it as `settings.icon-set: platform`. Placement and meaning are shared (the brand layer); the glyphs are each platform's. A web target in the same product picks one open set as usual and records it after the keyword: `platform · web <set, style, license — reason>` (no colon after `web`, so the YAML stays one value).

### Previews

A design-only HTML preview of a native screen (direction pick, mockup, sample page) shows each target's own glyphs, because a wrong set reads as the wrong platform:
- **Apple:** SF Symbols 27 exported from the SF Symbols app, only in a local, design-only mockup of an Apple-platform app, never on a public web page (`platforms/ios.md`): check the current license text before it is used, and never ship them in the web build. Otherwise the nearest open glyph, labelled "stand-in for SF Symbols" in the preview caption and Build Notes.
- **Android:** Material Symbols, the profile's style.
- **System bars** (time, signal, Wi-Fi, battery, home indicator or gesture handle) are drawn as that OS draws them: never the other OS's glyphs, never the product's own set.

| meaning | iOS (SF Symbols) | Android (Material Symbols) |
|---|---|---|
| back | `chevron.left` with the parent title | `arrow_back` |
| share | `square.and.arrow.up` | `share` |
| more | `ellipsis` or `ellipsis.circle` | `more_vert` |
| close | `xmark` | `close` |
| add | `plus` | `add` |
| search | `magnifyingglass` | `search` |
| settings | `gearshape` | `settings` |
| delete | `trash` | `delete` |

Names are each set's IDs; confirm them in the current set before use.

### Web, no set yet

Each bundle names one, matched to its type and shape:
- **stroke** near the body text's stem weight at the icon size: the scanner table `ICONS` gives the pairing (`node scripts/slop-scan.mjs --tables`); heavier type wants a heavier stroke or a filled style;
- **corners and terminals** follow the shape scale: rounded joins with rounded radii, mitred with square;
- **a filled companion** exists when selected states need one.

Open sets (confirm license before shipping):
- Material Symbols (Apache 2.0): variable fill, weight, grade, optical size; broadest coverage.
- Phosphor (MIT): six weights incl. duotone; friendly.
- Tabler (MIT): 2 px stroke, technical.
- Heroicons (MIT): outline, solid, mini; small and tight.
- Fluent UI System Icons (MIT), Carbon icons (Apache 2.0), Iconoir (MIT), Remix Icon (Apache 2.0), Radix Icons (MIT, 15 px grid, small).
- Lucide (ISC): good, and the shadcn default. With no reason it is the icon version of Inter (`icon-reflex`). Recorded in `settings.icon-set` with a reason, it is a choice.

A lock, or a reference with its own set (Carbon, Polaris, Primer Octicons, Spectrum, Atlassian, Gestalt), uses that set. A brand's proprietary set is never copied into another product.

### One set per target

Two sets on one target is Hard (`mixed-icon-sets`); different sets on different native targets is the rule above, not a mix. Not a second set: icons native controls draw themselves, third-party logos per their guidelines (sign-in, payment marks), flags, file-type artwork. A second set only on an explicit user instruction, recorded in the ledger.

## Size and alignment

- Sizes come from the type ramp: one icon size per text size (`ICONS.ramp`). Native: platform sizes.
- One stroke per size. Never scale a 24 px drawing to 14 px with its stroke: use the smaller size or the optical-size axis.
- Center on the text's cap height, not the line box. Gap from spacing tokens.
- An icon takes its label's color. Status icons use the status role and keep their text. Accent on every icon is decoration, except a platform's native sidebar tint (`platforms/macos.md` → Default rules).
- Icon size is not target size: icon buttons reach `UX-F1` with padding.

## Icon-only

Only when all hold:
- the glyph is conventional for the action on this platform (close, search, more, share, back, add, play, pause), or the posture is sovereign and it sits in a learned toolbar;
- it has an accessible name (`UX-F4`, Floor, `icon-no-name`): `aria-label` or hidden text on web, `accessibilityLabel`, `contentDescription`, `AutomationProperties.Name`, `tooltip-text` or a GTK accessible label, `Accessible.name` in QML;
- pointer platforms show a tooltip with the same name, plus its shortcut;
- not destructive, or its confirmation names the object (`UX-H7`).

Navigation keeps its labels where the platform expects them (`UX-H13`, `icon-only-nav`).

## States

- **Selected:** outline becomes filled, together with the platform's selection indicator. Never color alone.
- **Toggles** (mute, bookmark, pin) swap glyph and accessible name together.
- **Disabled** is the control's disabled state, not a gray icon on a live control.
- **Pending:** a spinner replaces the icon at the same size; the button keeps its width.

## Motion

Only as feedback for the action that touched it, at level 1. Never loop at rest. Never animate every icon on hover. Under reduced motion the glyph changes instantly.

## Direction

- **RTL:** mirror glyphs that show direction or order: back and forward, send, indent, text alignment, progress and slider direction. Don't mirror media controls, clocks, objects with no direction, digits or Latin text in a glyph, logos. Follow the set's mirroring metadata when it has some.
- **Metaphors are local.** A mailbox, a piggy bank, a hand gesture, a floppy disk, a currency sign read differently by market. Check the market note before a culture-bound glyph. Unsure: the word.

## Custom

Never hand-drawn by default: rough hand-coded SVG is a tell. Use the closest honest glyph, or the word. A custom glyph only when the user asks, on the set's own grid, stroke, corner and optical size (Apple: the SF Symbols custom template), recorded in the project's `iconography.md`.

## Density

| level | cumulative placements | recommended for |
|---|---|---|
| none | platform-required, status with text | reading, editorial, email |
| essential | + convention (item 1) | marketing, occasional use, forms |
| balanced | + recognition at speed (2) and scanning aid (4) | apps, dashboards, desktop tools, mobile utilities |
| rich | + icon-only where space requires (5) and leading menu glyphs | sovereign editors, pro tools |

One project level, from surface and posture. Memory can shift the recommendation one step. A locked placement survives level changes unless explicitly reopened. Stored as `settings.icons`.

## Plan

Derive placements from the level and each component's `## Icon slots` (`templates/library-files.md`). Show only slots that meet their minimum level and apply to the variant. `{icons.<name>}` maps a slot to its glyph ID in DESIGN.md. Apply confirmed exceptions last, never against platform or accessibility needs. Confirm the level and exceptions, not every placement on every screen.

**Already approved** (never asked, tagged `[platform]` or `[locked]`): platform-required icons (back or up, modal close, window controls, search-field glyph, iOS and Android bar glyphs with labels, icons native menus draw); placements a lock settled; status icons with text at every level; convention placements at every level except none.

Pilot example:

```text
Icon plan — Orders · icons: balanced · Phosphor regular, 20 px beside 15 px text
| # | where            | icon                  | why         | label            |
| 1 | toolbar · filter | Funnel                | recognition | keeps its label  |
| 2 | toolbar · export | DownloadSimple        | recognition | keeps its label  |
| 3 | row · status     | CheckCircle / Warning | status      | keeps its text   |
| — | sidebar items    | none                  | labels scan well alone | — |
```

**Recommended:** confirm this level. The user may change the level or edit rows by number. "No optional icons" sets none.

- **Direction pick:** render the set at the Recommended level, marked "icon preview". No approval implied.
- **Pilot:** confirming the table confirms level and exceptions. Record `settings.icons`, exceptions in the iconography foundation, slots in component files.
- **Continue and tune:** inherit level and slots, no question. Derive slots for new components. Ask only for out-of-level placements, in the scope question.
- **Unattended:** with a confirmed level, build normally. Without one, use Recommended placements, flag `[pending icon level]` in Build Notes, deliver the question. Never mark the level confirmed.

## Checks

| rule | tier | detect |
|---|---|---|
| icon-only control with no accessible name | Floor `UX-F4` | `icon-no-name` + visual pass |
| two icon sets on one target | Hard | `mixed-icon-sets` + visual pass |
| one OS's glyphs on another OS's screen or system bar | Hard (idiom leakage) | visual pass decides (`quality/verify.md` → Preview frames); the scanner's ◐ `platform-icon-leak` is a hint, never the verdict |
| icon-only navigation where labels are expected | Hard `UX-H13` | `icon-only-nav` (partial) + UX lens |
| emoji as icons | Hard | `emoji-icon` |
| a set by reflex (Lucide, no `icon-set:`) | Soft | `icon-reflex` |
| stock feature icons, sparkle for AI, icons in tiles | Soft | `lucide-five`, `sparkle-ai`, visual pass |
| outside the level or slots without an exception | P1 alignment | `quality/review/page.md` → Alignment |
| missing an expected glyph | Soft, P2 | `icon-missing` + visual pass |
