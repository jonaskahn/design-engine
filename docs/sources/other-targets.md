# Apps in other apps, games, TV, terminals: sources and open items

Maintainer notes for `products/hosted-app.md`, `products/focus-app.md`, `products/game.md`, `products/terminal-app.md` and `platforms/tv/look.md` in `skills/design-engine/`. Verified as of 2026-12-31, some pages from stored copies of October to December 2026. Each file links its sources beside the numbers; this list holds the rest and what is open. Host guides change often: re-read a row before you change it.

## Sources
- Kinds with store or safety rules (`products/kinds/mobile.md`, `products/kinds/web.md`), read 2026-12-31: Apple App Review 1.2 and 1.3 https://developer.apple.com/app-store/review/guidelines/ · Google Play Families https://support.google.com/googleplay/android-developer/answer/9893335 · Google Play user content https://support.google.com/googleplay/android-developer/answer/9876937 · Google Play social and dating https://support.google.com/googleplay/android-developer/answer/14747720 · two identifiers, no room number: Joint Commission (US) https://jointcommission.org/standards/standard-faqs/home-care/national-patient-safety-goals-npsg/000001545. The Google and Joint Commission pages were read through a tool that quotes, not in full.
- `extras/products/public-kiosk.md`: its own Sources line.
- Claude apps: https://claude.com/docs/connectors/building/mcp-apps/design-guidelines.md (copy of 2026-10-21)
- ChatGPT apps: https://developers.openai.com/plugins/concepts/ui-guidelines.md (copy of 2026-12-19)
- Telegram: https://core.telegram.org/bots/webapps
- Shopify navigation: https://shopify.dev/docs/apps/design/navigation
- Xbox accessibility 101 (text), 104 (subtitles), 112 (menus). 104 and 112 were read as archived pages; Microsoft moved the live ones to docs.xbox.com
- Steam Deck compatibility: https://partner.steamgames.com/doc/steamhardware/compat
- Apple HIG for tvOS: Layout (changed 2026-09-09), Typography, Accessibility, Focus and selection
- Android for TV: layouts, navigation, pointer remotes
- Terminal: https://clig.dev/, https://no-color.org/, GitHub CLI accessibility post

## Open
- **Zalo:** the design guide returned a server error on every try. The row is empty on purpose.
- **Samsung, LG, Fire TV:** guides blocked from here. No number in the skill.
- **Google TV:** its layout page gives three side margins (48, 58) and top margins (24, 27, 28), and a card width for five across that its own grid contradicts. Type, focus scale and button height come from the `tv-material` source, read by a helper: *(secondary)*.
- **Safari popup** on iPhone as a sheet: from a 2021 session, *(secondary)*.
- **Chrome side panel:** no minimum width published.
- **Terminal:** 80 × 24 is a convention. No standard found.
- Touch control placement in games follows Apple's game controls page, read by a helper.
- Left out on request: watch and headset.
