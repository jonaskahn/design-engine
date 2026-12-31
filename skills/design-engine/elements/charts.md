# Charts

For a screen that draws data. What a value may claim: `elements/components.md` → Honest data. Sizes and contrast: `rules/base.md` → Floors.

Contents: Chart or not · Which one · Honest axes · Rates and comparisons · Words on the chart · Color · Using it · States · Phone · Native · Tells

## Chart or not

Write down the question the chart answers and what the person does next. No question: no chart.

- One value: a number with its comparison. A few exact values, or a lookup: a table.
- Shape, trend, outliers or many values at once: a chart, with the numbers one step away.

## Which one

| question | chart | not |
|---|---|---|
| how does it change over time | line; bars for amounts per period | area for several overlapping series |
| which is bigger | bars, sorted by value; horizontal for long names | pie, bubbles |
| what share of a whole | one divided bar; a pie only for two or three parts | many slices, donut with a number for decoration |
| shares over time | stacked bars, few parts, the important one at the base | many thin bands |
| how is it spread | histogram, or dots for few cases | an average alone |
| do two things move together | scatter plot | two scales on one chart |
| where do we lose people | bars per step, with count and share of the step before | a drawn funnel whose area means nothing |
| planned against actual | bar with a target mark | gauge |
| when, by day and hour | grid of tinted cells with a legend | 24 lines |
| many series, same shape | small charts side by side on one scale | one chart with ten lines |

## Honest axes

- Bars and areas start at zero. A line may start elsewhere, with the first value readable on the axis.
- A gap in the data is a gap in the line, never zero and never joined. An unfinished period is marked ("today so far") and not compared with a full one.
- Time runs in even steps, also where data is missing. Charts that are compared share one scale.
- One scale per chart. Two units: two charts above each other on one time axis.
- A log scale, an index or a smoothed line says so on the chart. No curve through points that were measured singly.
- Joining, rounding or leaving out points is said beside it: "daily averages", "3 outliers above 900 not shown".

## Rates and comparisons

- Count first, divide last, round only what is shown. An average of percentages is wrong unless the groups are the same size: add up the counts.
- Every rate has its base. Base zero: "no visits yet", not 0% and not an error. Small base: show the counts, "2 of 3".
- From 10% to 12% is "2 points" or "20% more". Say which.
- A change from zero or across zero has no percentage: give both values.
- Compare like with like: same length, same weekdays, same filter. A filter shows where, never why.
- Up is not always good. Words say better or worse; color only supports them.

## Words on the chart

- **Title:** what, unit, period. It states a finding ("Returns doubled in May") only for fixed data that shows it. Live or filtered data gets a neutral title, because the finding can stop being true.
- Name the series at its line or bar. A legend only when there is no room; same order as the series.
- Few round axis steps, unit once. The value that matters is written on the chart.
- Source and time of the last reading, when somebody may act on it.

## Color

- One color for one thing, on every chart and after every filter. The series that matters has the color, the rest are quiet. A kind keeps the color it has on the screens (`kind-1` …).
- Groups: distinct hues. Low to high: one hue, light to dark. Around a middle: two hues with a neutral between. Status colors mean status only.
- Never color alone (`UX-F2`): label, dash, marker or order as well. Lines, bars and marks that carry meaning keep 3:1 against what is behind them, in each theme ([WCAG 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)).
- Dark theme: choose the colors again, don't invert them. More series than you can tell apart: small charts, or "others".

## Using it

- Every value a hover shows can also be reached by keyboard and by touch, and stands in the table. Nothing essential only in a tooltip.
- **Name and summary:** the chart has an accessible name and one sentence with the main point, made from the data on screen.
- **Table view,** one step away, same filter, same rounding, can be copied.
- A mark that opens something looks and works like a control. Selecting a range has a typed alternative.
- Live charts add at the end and don't jump while they are read; a pause is in reach. Motion: `elements/motion.md`.

## States

Loading keeps the size, no fake curve · no data says why · one single point is a point, not a line · all values equal · one giant value · negative values · part of the series missing, said in the chart · data stopped: the last reading with its time.

## Phone

First the number and the finding, then the chart. Fewer axis steps, fewer series, names on the marks, bars lying down, small charts under each other. Never the desktop chart scaled down: text keeps its floor size. Sideways scroll only for a long time axis, starting at the newest, with the scale in view.

## Native

The project's own chart library first (`intake/project.md` → Facts first), else the platform's, Swift Charts on Apple systems. Fonts, text size, contrast and dark setting follow the system. Check that the screen reader reads values, not "image". An unknown library: read its guide first (`rules/base.md` → Missing facts).

## Tells

Charts nobody asked for, a small line in every card without scale or label, 3D, a gradient fill that means nothing, invented series, a rainbow of equal colors. Also `checks/app-tells.md` → Application UI.
