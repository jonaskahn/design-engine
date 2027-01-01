---
version: alpha
name: Spoke & Pawl
description: The email a bicycle repair shop sends when a repair is ready, drawn on workshop blue with fixed parts in paint-marker yellow.
settings:
  status: confirmed 2027-01-01
  targets: [email]
  market: en-GB · suggested
  density: comfortable
  icons: none
  range: distinct
  borders: structural
  text-direction: ltr
  breakpoints: [600]
  container: 600px
colors:
  surface: "#DDE8F2"
  surface-raised: "#FFFFFF"
  surface-tint: "#E6F2FD"
  on-surface: "#10233F"
  muted: "#4A5B73"
  primary: "#0B4DB8"
  primary-hover: "#083B90"
  on-primary: "#FFFFFF"
  field: "#8CC4F2"
  field-line: "#CBE5FB"
  kind-1: "#FFD60A"
  kind-2: "#FFFFFF"
  focus: "#10233F"
  surface-dark: "#0A1524"
  surface-raised-dark: "#12213A"
  surface-tint-dark: "#1C3050"
  on-surface-dark: "#E8F0FA"
  muted-dark: "#A9BBD3"
  primary-dark: "#8CC4F2"
  on-primary-dark: "#10233F"
  focus-dark: "#FFD60A"
typography:
  display:
    fontFamily: Archivo
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.25
    fontVariation: "'wdth' 125"
  total:
    fontFamily: Archivo
    fontSize: 40px
    fontWeight: 700
    lineHeight: 1.2
  heading:
    fontFamily: Archivo
    fontSize: 22px
    fontWeight: 700
    lineHeight: 1.27
  item:
    fontFamily: Archivo
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.75
  body:
    fontFamily: -apple-system
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: -apple-system
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.43
rounded:
  none: 0px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.none}"
    padding: 12px 24px
---

## Overview
Direction: "Which parts of my bike did they touch?"

The customer's own bike, pale and complete, with only the worked-on parts inked and painted yellow. The price, the collection time and one button follow. Calm, exact, a little oily round the edges. Familiar reading order: headline, bike, money, work, warnings, collection.

## Colors
Source: derived from the subject. Field: the blue paper roll on every UK workshop bench. Yellow: the paint marker mechanics use to mark a bolt they have tightened.
Jobs: action `primary` · kinds `kind-1` = fixed (circle, number), `kind-2` = watch (square, letter) · place `field`, behind every picture and the headline only.
- `field-line` is for untouched parts in pictures, never text: it is low contrast on purpose.
- Ink on `field` is about 8:1, `primary` on white about 7.8:1, `muted` on white about 7:1.
- Dark: page, card, text and button change through `prefers-color-scheme` and Outlook's `data-ogsc`/`data-ogsb`. Pictures and the headline block keep their own colors in both themes, so no seam shows.

Details: inline

## Typography
Archivo at width 125 (OFL) for the headline, prices and headings: the wide lettering of a bike's down tube. It is an extra, never required. Verdana Bold is next in the stack because it is wide too, so lines break in nearly the same places. Classic Outlook gets Arial. Body: the reader's system face.

Details: inline

## Layout
One column, fluid to 600 px, in tables. Pairs (pay and collect, items 3 and 4, hours and address) are inline blocks with a classic Outlook ghost table; they stack under 600 px. Side padding 24 px, 16 px on a phone. Bike and hooks pictures run edge to edge.

Details: inline

## Elevation & Depth
Flat. Card and page differ by tone only. No shadows.

Details: inline

## Shapes
Square corners everywhere, like cut sheets off a roll. The only round thing is the numbered marker.

Details: inline

## Components
| component | file | source | status |
|---|---|---|---|
| button | — | index.html | built |
| numbered job with price | — | index.html | built |
| watch row | — | index.html | built |
| before and after picture | — | index.html | built |

- Pictures are PNG at 2x with alt text. When sending, replace each `data:` address with a hosted or `cid:` one; Gmail and Outlook drop `data:` pictures.
- A marker in the text always matches one on the bike. Before is pale, after is yellow.

## Screens
| screen | file | source | status |
|---|---|---|---|
| Repair ready | — | index.html | built |

## Anti-slop ledger
**Signature:** the customer's bike with only the repaired parts painted yellow, numbered to the bill.

**Rejected defaults:**
- Green tick and "Good news!": nothing → the headline says it is ready
- Receipt table on its own: which part each line means → the numbers on the bike
- Spanner and cog icons: nothing → the worn part beside the new one
- Cream ticket with stamp and serif: that somebody took care → the drawings of this bike

**Conventions:**
- Job: tell one customer the bike is ready, what it costs and when to come · compared: bill against estimate, touched parts against the rest · answers first: "What did you do to my bike, and what do I owe?" · world: blue roll, paint marker, chain gauge, hooks, tie-on ticket
- Tasks: see it is ready and the price; plan collection; check what was done; learn what to watch
- Posture: transient · novice
- Use: once per repair, on a phone, reopened at the counter
- Skeleton: normal email; one primary button; no dates without a weekday
- Skin: pictures, field color, wide headings
- Words: ticket, not job number; brake blocks, not pads; collect, not pick up

**Open problems:**
- Not seen in a real mail client; forced inversion and images off need a test send · index.html · 2027-01-01

## Do's and Don'ts
- Do: redraw the yellow parts for each repair; keep untouched parts pale.
- Do: say the estimate beside the bill, also when the bill is higher.
- Don't: use yellow for anything that was not worked on.
- Don't: put a price, time or warning only in a picture.
- Don't: add offers, ratings or a second filled button.

## Plain-text part
```text
Your mixte is ready, Maud. It stops in the rain again.
Ticket 2417

TO PAY WHEN YOU COLLECT: £107.50
£7.50 under our £115 estimate. Card or cash.

READY FROM Thursday 14 January, until 6pm
Friday 15 January, 9am to 6pm
Saturday 16 January, 9am to 4pm
Sunday and Monday closed

Tell us when you're coming: workshop@spokeandpawl.example
We'll have it by the door. You can also just turn up.

WHAT WE DID
1. Brake blocks, front and rear   £31.00
2. Chain and 6-speed freewheel    £46.50
3. Rear wheel trued               £16.00
4. Front brake cable              £14.00
Total, with £17.92 VAT           £107.50

WHAT TO WATCH FOR
A. First 10 miles: new blocks squeal. Brake early. Grinding is not
   normal: stop and look for grit.
B. After two weeks: the front lever will feel slack. We'll tighten
   it while you wait, no charge.
C. Before summer: the rear tyre is nearly done. Safe for about
   500 miles. A new one is £28 fitted.

Don't ride it if a brake lever touches the handlebar.
Ring us on 01632 960142.

COLLECT FROM
Unit 3, Old Lock Yard, Harwick HW4 2AA
Through the blue gate, past the pump. Bring your ticket number.
Your lock and key are in the basket.
Can't make it by Saturday 30 January? Reply and we'll keep it
longer. Storage is free.
```
