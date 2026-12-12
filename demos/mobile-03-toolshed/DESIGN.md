---
version: alpha
name: Toolshed
description: Neighbourhood tool library app. Browse reads as a painted pegboard wall; a tool on its hook is a filled silhouette, a tool out on loan is outline only, always with text.
colors:
  primary: "#1F5A47"
  on-primary: "#FFFFFF"
  accent: "#F5C400"
  accent-soft: "#FBEBA6"
  surface: "#F4F4EF"
  surface-raised: "#E8E9E1"
  wall: "#D4D6CC"
  wall-deep: "#B7BAAD"
  on-surface: "#1E211D"
  muted: "#4A4F46"
  border: "#A7AB9C"
  error: "#8A1F17"
  focus: "#1E211D"
typography:
  stencil:
    fontFamily: Big Shoulders Stencil
    fontSize: 72px
    fontWeight: 800
    lineHeight: 1
    letterSpacing: 0.14em
  title-ios:
    fontFamily: SF Pro (system)
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
  body-ios:
    fontFamily: SF Pro (system)
    fontSize: 17px
    lineHeight: 22px
  title-android:
    fontFamily: Roboto Flex
    fontSize: 24px
    fontWeight: 500
    lineHeight: 32px
  body-android:
    fontFamily: Roboto Flex
    fontSize: 14px
    lineHeight: 20px
rounded:
  ios-control: 25px
  ios-sheet: 38px
  android-button: 28px
  android-card: 16px
  day: 10px
spacing:
  s2: 2px
  s4: 4px
  s6: 6px
  s8: 8px
  s10: 10px
  s12: 12px
  s14: 14px
  s16: 16px
  s18: 18px
  s20: 20px
  s22: 22px
  s24: 24px
  s32: 32px
  s44: 44px
  s48: 48px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.android-button}"
    height: 56px
  keytag:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-surface}"
    rounded: 4px
    height: 22px
  day-picked:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.day}"
---

## Overview
Library: none (demo set) · Status: draft · Direction: B, the pegboard wall.

Toolshed is a volunteer-run tool library. The screen is the shed wall: each tool has a painted outline, filled when it hangs on its hook, outline only when it is out. Light theme only. Native chrome per platform; only the brand layer is shared.

## Colors
Source: painted hardboard pegboard in ash grey-green, a safety-yellow luggage tag, shed-door green paint chip, loan-card paper stock; derived by the builder (decide-everything run), not picked by a user. Mapping: `primary` is the iOS app tint and the M3 seed (dynamic color off, fixed scheme, cost: it will not follow the wallpaper). Yellow is a marker (selected slot, picked day, key tag), never the action colour, so `glassProminent` yellow-label contrast never arises.

Details: inline

## Typography
iOS and iPadOS: system face by text style (Large Title 34 down to Caption 2 11). Android: Roboto Flex on the M3 type scale. Brand moments only (the pickup code, key-tag numbers, wordmark): Big Shoulders Stencil 800, the stencil on the shed sign.

Details: inline

## Layout
Spacing is a 2-step scale (s2 to s48, tokens above): 8 pt rhythm on Apple, 4 dp grid on Android, half steps only for text-baseline offsets and bezel geometry. Phone: one detail column with a sheet (iOS) or in-page terms plus bottom bar (Android). iPad landscape: sidebar, list, detail, reservation panel. Android tablet landscape: rail, list, detail, supporting pane.

Details: inline

## Elevation & Depth
Tonal surfaces (paper, paper-2, wall) and full 1px borders. Glass only on Apple nav controls. No decorative shadow on content.

Details: inline

## Shapes
Each platform keeps its own scale (iOS capsule and concentric, M3 12/16/28 dp). The day cell is 10 (iOS) or 12 (Android).

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| silhouette (on hook / out) | inline | demos/mobile-03-toolshed/src/sprite.mjs | built |
| availability strip, 14 days | inline | demos/mobile-03-toolshed/shared.css | built |
| key tag | inline | demos/mobile-03-toolshed/shared.css | built |
| pickup-code ticket | inline | demos/mobile-03-toolshed/shared.css | built |

## Motion
Native first (`motion.md`). Tokens are the platform's own: SwiftUI `.smooth` for the sheet and selection, `MotionScheme.standard()` on Android (operating, repeated, low-stakes). Reduced motion: sheet and pane changes cross-fade, selected-slot state is instant.

Details: brief.md

## Screens
| screen | file | source | status |
|---|---|---|---|
| Tool detail with reserve step, iPhone | ios.html | demos/mobile-03-toolshed | built |
| Tool detail with reserve step, Android phone | android.html | demos/mobile-03-toolshed | built |
| Split view with reservation panel and pickup ticket, iPad | ipados.html | demos/mobile-03-toolshed | built |
| List-detail with supporting pane, Android tablet | android-tablet.html | demos/mobile-03-toolshed | built |

## Anti-slop ledger
**Signature:** the pegboard silhouette. Each tool is a flat painted outline; ink-filled = on its hook, outline only = out on loan; the status is always also written ("Available today", "Back Thursday", "On loan until 14 Dec").

**Rejected defaults:**
- cream paper with terracotta accent (next: sand and olive) → pegboard ash grey-green, shed green, tag yellow
- teal or emerald action colour (next: forest green with gold) → one shed-door green used for action only, yellow as marker
- Inter / system-only brand voice (next: Space Grotesk, Fraunces) → system and Roboto Flex for UI per platform, stencil face only for sign lettering
- pill rainbow category chips (next: tinted pills per category) → one tonal chip state, categories as text
- card grid with photo thumbnails and star ratings (next: masonry) → cards-free rows on the wall with silhouettes
- calendar with coloured dots (next: heat-map) → hatched, labelled strip
- urgency copy "only 1 left" (next: "2 people viewing") → none; availability is dated fact

**Conventions:**
- Tasks: (1) check whether a tool is free this weekend, (2) reserve it, (3) show the code at pickup. Posture: occasional, novice, community tone. [brief]
- iOS: floating tab bar (Browse, My loans, Shed, Account), large title, back button, sheet with grabber and detents, role-ordered buttons, changes apply immediately. iPad: sidebar + split view. Android: top app bar with back, navigation bar (compact) or rail (tablet), filled button, trailing-edge dialog actions, list-detail and supporting pane. [platform]

**Deliberate exceptions:**
- `backdrop-blur` — Liquid Glass on the floating back and share buttons is the Apple platform material; content layers stay opaque · platform · 2026-12-12

## Do's and Don'ts
- Do pair every silhouette state with the written status; Don't carry availability by fill alone.
- Do hatch and label unavailable days ("Out", "Shut", "Loan", "Back"); Don't use colour-only calendar cells.
- Do show loan length, deposit and late rule before the Reserve action; Don't reveal costs at the last step.
- Don't use cream and terracotta, teal or emerald as the action colour, gradients, or glass on rows and cards.
- Don't use stars, "popular" badges, "only N left" or viewer counts.
- Don't use a FAB on iOS or iOS-style sheets and chevrons on Android; Don't use Lucide on Android or Material Symbols on iOS.
- Don't use one-sided borders or stripes; use full borders, tonal surfaces, hatch.
- Don't use SF or Roboto as a decorative brand face; the stencil appears only as sign lettering (code, key tags, wordmark).
