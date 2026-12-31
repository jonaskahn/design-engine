# Icons

Contents: When an icon earns its place · Set · Size and alignment · Icon-only · States · Motion · Direction · Custom · Density · Plan · Checks

One set, predictable placements across screens. Native set, sizes, rendering: profile's `Icons`.

## When an icon earns its place

Place one only when at least one holds:

1. **Convention.** The platform or category relies on it: back, close, search, share, overflow, tab and navigation bar destinations, window controls, cart.
2. **Recognition at speed.** A repeated action in a sovereign tool, toolbar or dense list: bold, filter, sort, refresh.
3. **Status that must survive color.** Error, warning, success, info, beside their text (`UX-F2`).
4. **Scanning aid.** A leading glyph tells clearly different kinds of object apart (file types, leave types), often as the second sign beside a kind's color (`direction/palette.md` → Color jobs).
5. **Space.** The label won't fit, and the action passes Icon-only, below.

Leave it out when any of these holds:
- it repeats the word beside it with no scanning gain (every settings row, bolt beside "Fast");
- it decorates a feature list or heading (three icon cards, icons in rounded tiles);
- the concept has no shared glyph ("AI", "insights", "growth": sparkle or rocket is a tell);
- the set has no honest glyph and a near miss would mislead.

Leaving out an icon that items 1–3 and the project level call for is a gap, not restraint (`icon-missing`, Soft). Items 4–5: in doubt, the word wins.

## Set

### Per target

A native target uses its platform's own set, fixed and **Recommended**: SF Symbols on Apple, Material Symbols on Android, Segoe Fluent Icons or Fluent UI System Icons on Windows. License and preview stand-in: `platforms/<platform>/look.md` → Icons and fonts.

- Several native targets: one set per target, never one set on all. Placement and meaning are shared (brand layer); glyphs are each platform's.
- Record `settings.icon-set: platform`. A web target in the same product picks one open set as usual and records it after the keyword: `platform · web <set, style, license — reason>`. No colon after `web`, so the YAML stays one value.

- **A preview shows each target's own glyphs,** or that OS's stand-in with its label (`platforms/<platform>/look.md` → Icons and fonts). A system font loads by name only; never embed one whose license forbids it. Phones and tablets: `platforms/device-frames.md` → Glyphs and fonts.
- **Web with no set yet:** `elements/icon-sets.md`. Lucide with no reason is a reflex (`icon-reflex`); recorded in `settings.icon-set` with a reason, it is a choice.

### One set per target

Two sets on one target is Hard (`mixed-icon-sets`); different sets on different native targets are not a mix. These do not count as a second set: icons that native controls draw, third-party logos per their guidelines (sign-in, payment marks), flags, file-type artwork. A second set only on explicit user instruction, recorded in the ledger.

## Size and alignment

- Sizes from type ramp: one icon size per text size (`ICONS.ramp`). Native: platform sizes.
- One stroke per size. Never scale a 24 px drawing to 14 px with its stroke: use a smaller size or the optical-size axis.
- Center on the text's cap height, not the line box. Gap from spacing tokens.
- Icon takes its label's color. Status icons use the status color role and keep their text. Accent color on every icon is decoration, except the platform's native sidebar tint (`platforms/macos/look.md` → Default rules).
- Icon size is not target size: icon buttons reach `UX-F1` with padding.

## Icon-only

Only when all hold:
- the glyph is conventional for the action on this platform (close, search, more, share, back, add, play, pause), or posture is sovereign and it sits in a learned toolbar;
- it has an accessible name (`UX-F4`, Floor, `icon-no-name`): `aria-label` or hidden text on web, `accessibilityLabel`, `contentDescription`, `AutomationProperties.Name`, `tooltip-text` or GTK accessible label, `Accessible.name` in QML;
- pointer platforms show a tooltip with the same name, plus its shortcut;
- it is not destructive, or its confirmation names the object (`UX-H7`).

Navigation keeps its labels where platform expects them (`UX-H13`, `icon-only-nav`).

## States

- **Selected:** outline becomes filled, with platform's selection indicator. Never color alone.
- **Toggles** (mute, bookmark, pin) swap glyph and accessible name together.
- **Disabled** is the control's disabled state, not a gray icon on a live control.
- **Pending:** spinner replaces icon at same size; button keeps its width.

## Motion

Only as feedback for the action that touched it, at level 1. Never loop at rest. Never animate every icon on hover. Under reduced motion, the glyph changes instantly.

## Direction

- **RTL:** mirror glyphs showing direction or order: back and forward, send, indent, text alignment, progress and slider direction. Don't mirror media controls, clocks, logos, objects with no direction, or digits and Latin text inside a glyph. Follow the set's mirroring metadata where it exists.
- **Metaphors are local.** Mailbox, piggy bank, hand gesture, floppy disk or currency sign reads differently by market. Check the market note before using a culture-bound glyph. Unsure: use the word.

## Custom

Never hand-drawn by default: rough hand-coded SVG is a tell. Use the closest honest glyph, or the word. A custom glyph only when the user asks, on the set's own grid, stroke, corner and optical size (Apple: SF Symbols custom template), recorded in project's `iconography.md`.

## Density

| level | cumulative placements | usually fits |
|---|---|---|
| none | platform-required, status with text | reading, editorial |
| essential | + convention (item 1) | marketing, occasional use, forms |
| balanced | + recognition at speed (2) and scanning aid (4) | apps, dashboards, desktop tools, mobile utilities |
| rich | + icon-only where space requires (5) and leading menu glyphs | sovereign editors, pro tools |

A starting point: the context decides, picked or asked as `intake/questions.md` → Levels says. One level for the project, stored as `settings.icons`; a screen that works differently (an editor inside a marketing site) may take its own, with its reason in the plan. A locked placement survives level changes unless explicitly reopened.

## Plan

Derive placements from the level and each component's icon slots. Show only slots that meet their minimum level and apply to the variant. `{icons.<name>}` maps a slot to its glyph ID in DESIGN.md. Apply confirmed exceptions last, never against platform or accessibility needs. Confirm the level and exceptions, not every placement.

**Already approved** (never asked, tagged `[platform]` or `[locked]`): platform-required icons (back or up, modal close, window controls, search-field glyph, iOS and Android bar glyphs with labels, icons that native menus draw); placements the lock settled; status icons with text at every level; convention placements at every level except none.

Pilot example:

```text
Icon plan — Orders · icons: balanced · Phosphor regular, 20 px beside 15 px text
| # | where            | icon                  | why         | label            |
| 1 | toolbar · filter | Funnel                | recognition | keeps its label  |
| 2 | toolbar · export | DownloadSimple        | recognition | keeps its label  |
| 3 | row · status     | CheckCircle / Warning | status      | keeps its text   |
| — | sidebar items    | none                  | labels scan well alone | — |
```

**Recommended:** confirm this level. User may change level or edit rows by number. "No optional icons" sets none.

- **Direction pick:** render the set at the Recommended level, marked "icon preview". No approval implied.
- **Pilot:** confirming the table confirms level and exceptions. Record `settings.icons`, exceptions in the iconography foundation, slots in component files.
- **Continue and tune:** inherit level and slots, no question. Derive slots for new components. Ask only about out-of-level placements, inside the scope question.
- **Unattended:** with a confirmed level, build normally. Without one: a confident level is `[suggested]` with its reason; an unsure one uses the Recommended placements, flagged `[pending icon level]` in Build Notes, with the question delivered. Neither is marked confirmed.

## Checks

Visual pass backs every scanner id.

| tier | rule (scanner id) |
|---|---|
| Floor `UX-F4` | icon-only control, no accessible name (`icon-no-name`) |
| Hard | two sets on one target (`mixed-icon-sets`); emoji as icons (`emoji-icon`); one OS's glyphs on another OS's screen or system bar, idiom leakage (`platform-icon-leak`) |
| Hard `UX-H13` | icon-only navigation where labels are expected (`icon-only-nav`, partial, + UX lens) |
| Soft | set by reflex, Lucide with no `icon-set:` (`icon-reflex`); stock feature icons, sparkle for AI, icons in tiles (`lucide-five`, `sparkle-ai`) |
| Soft, P2 | missing expected glyph (`icon-missing`) |
| P1 alignment | a glyph outside the level or slots, with no recorded exception |
