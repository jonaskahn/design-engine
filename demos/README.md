# Demo gallery sources

Nine fictional products designed with the `design-engine` skill. Each is an HTML source here and a 2x PNG in `assets/demo/`. Sample data only; no real brands, logos, or people.

| id | product | core | targets |
|---|---|---|---|
| `web-01-lockkeeper` | Lockkeeper: lock and passage scheduling for a canal authority | application UI | web |
| `web-02-kilnshare` | Kilnshare: kiln-load planning and booking for a pottery studio | application UI, booking | web |
| `web-03-salvor` | Salvor: architectural salvage marketplace | marketplace | web |
| `desktop-01-offcut` | Offcut: cut-list nesting for sheet goods | desktop app | macOS + Windows |
| `desktop-02-etude` | Etude: practice timer and log for musicians | desktop utility | macOS + Windows |
| `desktop-03-proofsheet` | Proofsheet: contact-sheet photo culling | desktop app | macOS + Windows |
| `mobile-01-birdsong` | Birdsong: bird ID by sound, with a life list | mobile app | iOS + Android + iPadOS + Android tablet |
| `mobile-02-coulomb` | Coulomb: EV charging session and stop finder | mobile app | iOS + Android + iPadOS + Android tablet |
| `mobile-03-toolshed` | Toolshed: neighbourhood tool library | mobile app | iOS + Android + iPadOS + Android tablet |

## Layout

```text
demos/<id>/brief.md        the design brief, palette sources, ledger, slop gate result
demos/<id>/*.html          one HTML source per render (shared CSS/JS/fonts/icons beside them)
assets/demo/<id>[-variant].png        2x render
assets/demo/thumbs/<id>[-variant].jpg  960 px wide thumbnail
demos/tools/shot.mjs       HTML to PNG (headless Chrome over CDP, no dependencies)
```

Render:

```sh
node demos/tools/shot.mjs demos/web-01-lockkeeper/index.html assets/demo/web-01-lockkeeper.png --w 1440 --h 900 --thumb assets/demo/thumbs/web-01-lockkeeper.jpg
```

Fonts are open-licensed files kept beside each source. Apple system faces render through `system-ui` on a Mac. Windows renders use Selawik in place of Segoe UI Variable, which isn't redistributable. Glass and Mica are CSS imitations.
