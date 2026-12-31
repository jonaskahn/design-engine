# Work tools

ERP, CRM, HR, finance, stock, case work and any admin with records: people use it all day to find, check, change and hand over records. Read with `products/web/application.md`; its Watch for holds the basics (whose record is open, blocked actions, results of an action on many, two people on one record, kept filters), and this file adds to it.

Contents: Page shapes · Tables · Editing · Many at once · Approvals · History · Import · Export and print · Roles · Keyboard · Required states · Not for

Ask at most two of these, when the request leaves them open: Who may change what? What must be provable later? How many rows on a normal and on the worst day? What do they paste from or export to?

## Page shapes

Most tools need two or three. Name the shape of each screen in the plan. The last column usually comes first in view; the other ways to begin are the First answer line of its comparison (`products/index.md` → Comparison).

| shape | the person comes to | leads |
|---|---|---|
| **Find** | get to one of many | search and filters, then the table |
| **Clear** | empty a queue | what gets worse if it waits, and how many are left |
| **Record** | understand and change one | identity, state, what is due next; related lists below |
| **Enter** | put in a document with lines (order, invoice, claim) | header fields, a grid of lines, a running total |
| **Overview** | see what needs them today | exceptions with a link to the list behind each number |

## Tables

- **Count:** say the true number of rows and what is loaded ("1–50 of 12,418"). Paging when people compare, refer to or select across rows; endless scroll only for a feed.
- **Totals** follow the filter and say so: "Total of 212 filtered rows", not of the page on screen.
- **Columns:** people choose, order and size them. The column that names the row stays in place on sideways scroll.
- **Alignment:** numbers to the end edge with tabular figures and one precision per column; the unit or currency in the header, or in every cell when it differs.
- **Long values:** wrap or cut on purpose, with the full value one step away. An ID is never cut.
- **Saved views:** say private or shared, which one is the default, and "changed" when the filter no longer matches the saved one.
- **Row height** is the user's choice, from the density levels (`rules/comfort.md`). Common steps: 32, 40 and 48 px ([Carbon](https://carbondesignsystem.com/components/data-table/usage/), read 2026-12-31).

## Editing

Pick one save model per screen and show it. Never mix two.

| model | for | shows |
|---|---|---|
| cell | one field, no rule across fields | saved or failed, at the cell |
| row | fields that depend on each other | Save and Cancel on the row |
| whole grid | many edits that belong together | changed cells marked, their number, one Save and one Discard |

- An error sits at its cell and in a list above the grid that leads to it. The other rows keep their changes (`UX-H8`).
- Paste from a spreadsheet fills cells down and right, shows what changed before it is saved, and names the values it could not read.
- A calculated or locked field looks read-only and says where its value comes from.

## Many at once

- "Select all" says what it means: "50 on this page" or "all 1,204 that match".
- A field that differs between the selected records says "Mixed". Left alone, it stays as it is.
- Before it runs: how many records change, from what to what, and which are left out and why.
- While rows are selected, their own row buttons rest. A long run goes on in the background and reports at the end.

## Approvals

- In view for the decision: who asked, when, the amount or change, the limit it crosses, attachments, and what this approval starts.
- In the list, the size of each request has its own aligned column. Its age shows only on the ones that waited too long.
- A row says its problem in the words of the decision ("leaves 1 of 3 in the warehouse", not "conflict"), with the same strength for every kind of problem.
- A reject or a return needs a reason, and the reason reaches the person who asked.
- Show the chain: who has decided, who is next, since when. Say what happens when someone is away.
- Nobody approves their own request, unless the business says so. The button is absent, with the reason in its place.
- The request changed after it was opened: say so and show the difference, before the decision counts.

## History

- Records about money, people, stock or safety keep who, when, and old value to new value, in words a reader knows, not field codes.
- A correction is a new entry. The old one stays.
- Filter by person, field and date. Machine changes carry the name of the job or import that made them.

## Import

Five steps, and nothing is written before the fourth: choose the file, with a sample to download · match columns, guesses marked as guesses · **check run** (new, changed, unchanged and refused rows, with the reason per row) · confirm · result, with the refused rows as a file to fix and load again. Say whether an import can be undone.

## Export and print

- Say what goes out: this page, the filtered rows or everything; which columns; how many rows.
- The file carries its date, filter and units, because it will be read without the screen.
- A long export runs in the background and says where it will be.
- Print has its own layout: header row on every page, page numbers, no navigation, no cut columns.

## Roles

- Hidden value ("You can't see salaries"), locked value (seen, not changed) and empty value look different.
- No access: say who can give it, with a way to ask.
- An admin can look at a screen as another role sees it, with a clear sign that they do.

## Keyboard

- In a grid the arrows move, Enter or typing starts an edit, Esc undoes the cell, Tab goes to the next field. The whole grid is one Tab stop.
- Line entry never needs the mouse: search an item, quantity, next line.
- After an action on a queue item, focus goes to the next item.

## Required states

A filter with no match · more rows than can be shown · a cell that failed to save · someone else changed it · part of a bulk run failed · waiting for approval · returned with a reason · locked period or closed record · session ended with unsaved edits.

## Not for

A small admin page with one list and one form: `products/web/application.md` alone. Don't add history, import or approvals nobody asked for: offer them as an option (`intake/questions.md` → Options).

Preview and test with 200 rows or more and real-looking long values, marked as sample data. Five tidy rows prove nothing.
