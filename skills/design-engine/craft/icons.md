# Icons

Contents: When an icon earns its place · Set · Size and alignment · Icon-only · States · Motion · Direction · Custom · Density · Plan · Checks

One set, predictable placements across screens. Read when bundle, screen or component places icons. Native set, sizes and rendering per OS: profile's `Icons` section.

Verified as of: 2026-12-12. Sources: https://developer.apple.com/sf-symbols/ · https://developers.google.com/fonts/docs/material_symbols · https://learn.microsoft.com/windows/apps/design/style/segoe-fluent-icons-font · https://github.com/microsoft/fluentui-system-icons · https://developer.gnome.org/hig/guidelines/ui-icons.html · https://develop.kde.org/hig/ · https://www.w3.org/WAI/WCAG22/Understanding/non-text-content

## When an icon earns its place

Place one only when at least one holds:

1. **Convention.** The platform or category relies on it: back, close, search, share, overflow, tab and navigation bar destinations, window controls, cart.
2. **Recognition at speed.** A repeated action in sovereign tool, toolbar or dense list: bold, filter, sort, refresh.
3. **Status that must survive color.** Error, warning, success, info, beside their text (`UX-F2`).
4. **Scanning aid.** A leading glyph telling really different kinds of object apart (file types, channel types).
5. **Space.** Icon-only where label won't fit, and action passes Icon-only below.

Leave it out when:
- it repeats word beside it with no scanning gain (every settings row, bolt beside "Fast");
- it decorates feature list or heading (three icon cards, icons in rounded tiles);
- concept has no shared glyph ("AI", "insights", "growth"): sparkle or rocket is tell, not meaning;
- set has no honest glyph and near miss would mislead.

Omitting icon that items 1–3 call for at project level is gap, not restraint (`icon-missing`, Soft). Items 4–5: in doubt, word wins.

## Set

### Native targets

The platform set, fixed and **Recommended** (profile → Icons).

### Per target

Several native targets: one set per target, never one set on all: SF Symbols on Apple, Material Symbols on Android, Segoe Fluent Icons or Fluent UI System Icons on Windows, Adwaita symbolic icons on GNOME, Breeze Icons on KDE. License and preview stand-in: `platforms/<platform>.md` → Icons and fonts. Qt resolves icons per target via `QIcon::fromTheme` and `QIcon::ThemeIcon`: keep that, never one bundled set on every OS (`platforms/qt.md`). Record `settings.icon-set: platform`. Placement and meaning are shared (brand layer); glyphs are each platform's. A web target in same product picks one open set as usual and records it after keyword: `platform · web <set, style, license — reason>` (no colon after `web`, so YAML stays one value).

### Previews

A design-only HTML preview of native screen (direction pick, mockup, sample page) shows each target's own glyphs; wrong set reads as wrong platform:
- **Apple:** SF Symbols only where `platforms/ios.md` → Icons and fonts allows (check current license text first; never in web build). Else that section's stand-in, labelled "stand-in for SF Symbols" in caption and Build Notes.
- **Android:** Material Symbols, profile's style.
- **System bars** (time, signal, Wi-Fi, battery, home indicator or gesture handle) drawn as that OS draws them: never other OS's glyphs, never product's set.

| meaning | iOS (SF Symbols) | Android (Material Symbols) |
|---|---|---|
| back | `chevron.left` with parent title | `arrow_back` |
| share | `square.and.arrow.up` | `share` |
| more | `ellipsis` or `ellipsis.circle` | `more_vert` |
| close | `xmark` | `close` |
| add | `plus` | `add` |
| search | `magnifyingglass` | `search` |
| settings | `gearshape` | `settings` |
| delete | `trash` | `delete` |

Names are set IDs; confirm them in current set.

### Web, no set yet

Each bundle names one, matched to its type and shape:
- **stroke** near body text's stem weight at icon size: pairing in scanner table `ICONS` (`node scripts/slop-scan.mjs --tables`); heavier type wants heavier stroke or filled style;
- **corners and terminals** follow shape scale: rounded joins with rounded radii, mitred with square;
- **a filled companion** exists when selected states need one.

Open sets (confirm license before shipping):
- Material Symbols (Apache 2.0): variable fill, weight, grade, optical size; broadest coverage.
- Phosphor (MIT): six weights incl. duotone; friendly.
- Tabler (MIT): 2 px stroke, technical.
- Heroicons (MIT): outline, solid, mini; small and tight.
- Fluent UI System Icons (MIT), Carbon icons (Apache 2.0), Iconoir (MIT), Remix Icon (Apache 2.0), Radix Icons (MIT, 15 px grid, small).
- Lucide (ISC): good, and shadcn default. With no reason it is icon Inter (`icon-reflex`). Recorded in `settings.icon-set` with reason, it is choice.

A lock, or reference with its own set (Carbon, Polaris, Primer Octicons, Spectrum, Atlassian, Gestalt), uses that set. Never copy brand's proprietary set into another product.

### One set per target

Two sets on one target is Hard (`mixed-icon-sets`); different sets on different native targets is rule above, not mix. Not second set: icons native controls draw, third-party logos per their guidelines (sign-in, payment marks), flags, file-type artwork. A second set only on explicit user instruction, recorded in ledger.

## Size and alignment

- Sizes from type ramp: one icon size per text size (`ICONS.ramp`). Native: platform sizes.
- One stroke per size. Never scale 24 px drawing to 14 px with its stroke: use smaller size or optical-size axis.
- Center on text's cap height, not line box. Gap from spacing tokens.
- An icon takes its label's color. Status icons use status role and keep their text. Accent on every icon is decoration, except platform's native sidebar tint (`platforms/macos.md` → Default rules).
- Icon size is not target size: icon buttons reach `UX-F1` with padding.

## Icon-only

Only when all hold:
- glyph is conventional for action on this platform (close, search, more, share, back, add, play, pause), or posture is sovereign and it sits in learned toolbar;
- it has accessible name (`UX-F4`, Floor, `icon-no-name`): `aria-label` or hidden text on web, `accessibilityLabel`, `contentDescription`, `AutomationProperties.Name`, `tooltip-text` or GTK accessible label, `Accessible.name` in QML;
- pointer platforms show tooltip with same name, plus its shortcut;
- not destructive, or its confirmation names object (`UX-H7`).

Navigation keeps its labels where platform expects them (`UX-H13`, `icon-only-nav`).

## States

- **Selected:** outline becomes filled, with platform's selection indicator. Never color alone.
- **Toggles** (mute, bookmark, pin) swap glyph and accessible name together.
- **Disabled** is control's disabled state, not gray icon on live control.
- **Pending:** spinner replaces icon at same size; button keeps its width.

## Motion

Only as feedback for action that touched it, at level 1. Never loop at rest. Never animate every icon on hover. Under reduced motion glyph changes instantly.

## Direction

- **RTL:** mirror glyphs showing direction or order: back and forward, send, indent, text alignment, progress and slider direction. Don't mirror media controls, clocks, objects with no direction, digits or Latin text in glyph, logos. Follow set's mirroring metadata where it exists.
- **Metaphors are local.** A mailbox, piggy bank, hand gesture, floppy disk or currency sign reads differently by market. Check market note before culture-bound glyph. Unsure: word.

## Custom

Never hand-drawn by default: rough hand-coded SVG is tell. Use closest honest glyph, or word. A custom glyph only when user asks, on set's own grid, stroke, corner and optical size (Apple: SF Symbols custom template), recorded in project's `iconography.md`.

## Density

| level | cumulative placements | recommended for |
|---|---|---|
| none | platform-required, status with text | reading, editorial, email |
| essential | + convention (item 1) | marketing, occasional use, forms |
| balanced | + recognition at speed (2) and scanning aid (4) | apps, dashboards, desktop tools, mobile utilities |
| rich | + icon-only where space requires (5) and leading menu glyphs | sovereign editors, pro tools |

One project level, from surface and posture. Memory can shift recommendation one step. A locked placement survives level changes unless explicitly reopened. Stored as `settings.icons`.

## Plan

Derive placements from level and each component's `## Icon slots` (`templates/library-files.md`). Show only slots that meet their minimum level and apply to variant. `{icons.<name>}` maps slot to its glyph ID in DESIGN.md. Apply confirmed exceptions last, never against platform or accessibility needs. Confirm level and exceptions, not every placement.

**Already approved** (never asked, tagged `[platform]` or `[locked]`): platform-required icons (back or up, modal close, window controls, search-field glyph, iOS and Android bar glyphs with labels, icons native menus draw); placements lock settled; status icons with text at every level; convention placements at every level except none.

Pilot example:

```text
Icon plan — Orders · icons: balanced · Phosphor regular, 20 px beside 15 px text
| # | where            | icon                  | why         | label            |
| 1 | toolbar · filter | Funnel                | recognition | keeps its label  |
| 2 | toolbar · export | DownloadSimple        | recognition | keeps its label  |
| 3 | row · status     | CheckCircle / Warning | status      | keeps its text   |
| — | sidebar items    | none                  | labels scan well alone | — |
```

**Recommended:** confirm this level. The user may change level or edit rows by number. "No optional icons" sets none.

- **Direction pick:** render set at Recommended level, marked "icon preview". No approval implied.
- **Pilot:** confirming table confirms level and exceptions. Record `settings.icons`, exceptions in iconography foundation, slots in component files.
- **Continue and tune:** inherit level and slots, no question. Derive slots for new components. Ask only about out-of-level placements, in scope question.
- **Unattended:** with confirmed level, build normally. Without one, use Recommended placements, flag `[pending icon level]` in Build Notes, deliver question. Never mark level confirmed.

## Checks

| rule | tier | detect |
|---|---|---|
| icon-only control with no accessible name | Floor `UX-F4` | `icon-no-name` + visual pass |
| two icon sets on one target | Hard | `mixed-icon-sets` + visual pass |
| one OS's glyphs on another OS's screen or system bar | Hard (idiom leakage) | `platform-icon-leak` + visual pass (`quality/verify.md` → Preview frames) |
| icon-only navigation where labels are expected | Hard `UX-H13` | `icon-only-nav` (partial) + UX lens |
| emoji as icons | Hard | `emoji-icon` |
| set by reflex (Lucide, no `icon-set:`) | Soft | `icon-reflex` |
| stock feature icons, sparkle for AI, icons in tiles | Soft | `lucide-five`, `sparkle-ai`, visual pass |
| outside level or slots without exception | P1 alignment | `quality/review/page.md` → Alignment |
| missing expected glyph | Soft, P2 | `icon-missing` + visual pass |
