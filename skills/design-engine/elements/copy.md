# Copy

Template copy gives a page away faster than a gradient. These rules cover every string the skill writes: pilot and preview text, Final Prompt examples, states, labels.

## Draft copy and facts

- No copy supplied: write specific, realistic text from the brief and the user's description. Mark `[draft copy]` once per block (small tag in previews, comment in code), state strings included. Never lorem ipsum or "Feature title here".
- Facts stay placeholders: numbers, prices, names, quotes, customer names, logos, capability or performance claims. Write `[needs real data: <what>]`. Draft copy never adds a capability the user did not describe.
- Confidential context stays generalized (`rules/base.md` → Privacy and accuracy).

## Voice

- Say what it does, for whom, with nouns from the subject's world: "Plan tomorrow's crossing around the tide", not "Elevate your sailing experience".
- **Swap test:** a competitor's name fits the sentence? Rewrite it.
- One claim per sentence. Concrete before abstract. A number only when real.
- Match the audience's register and the user's language. Reuse the product's own terms.
- Capitalization follows the profile (GNOME: header capitalization for titles and header buttons). Web: sentence case. Title case on every heading is a tell.

## Headings and labels

- A screen title may be a noun: "Invoices". Headings in marketing, help and long pages are statements, questions or verb phrases, key word first: "Pay an invoice", not "Invoice management" (`UX-S3`); noun-only only on reference lists. Siblings parallel.
- Labels, menu items and rows differ by the first word: "Invoices · overdue", "Invoices · paid".
- No happy talk or instructions on the primary path (`UX-S5`). Needs instructions: `UX-H2` failed; fix the design, not the copy.

## Actions

- Verb + object, naming the outcome: "Create invoice", "Export CSV". Not "Submit", not "OK" where a verb fits.
- Links make sense out of context: "Read the refund policy", not "Click here". Same text, same destination.
- One name through the whole flow: "Publish" → toast "Published" → menu "Unpublish".
- Destructive confirmations name the object, count and consequence: "Delete 3 invoices? This can't be undone." Buttons "Delete invoices" and "Cancel".
- Decline options are neutral: "Not now", "No thanks". Never confirmshaming, never double negative (`UX-H9`).
- Marketing CTAs name the first real step: "Plan a trip", "See a sample report". Not "Get started", "Learn more".

## States

- **Errors:** what happened, why when known, how to fix, in the field's terms ("Enter a date after today"), next to the cause. Input kept. No apology, blame, "Oops" or bare codes (`UX-H5`).
- **Empty:** why it's empty, plus first action. First run, no results and cleared list each get their own copy.
- **Loading:** once a pending state shows (`UX-H6`), name what is loading.
- **Success:** name the object and what changed. No celebration for routine actions. A flow's end says what happens next.

## Hard moments

Something went wrong, or nobody knows. Three short sentences at most, in this order; an empty one is left out.

1. **Certain:** what surely happened. "5 of 7 files are uploaded."
2. **Open:** what nobody can know yet. "We can't tell yet if the payment arrived." Never "failed" for it: the words name only what the code has checked, so "Check your connection" needs a device that is offline.
3. **Safe:** what they can do now without harm. May this request run twice and count once? The code says. Yes: offer it, for the open part only: "Upload the last 2 files". No, or not known: no such button, but what not to do and where to look. "Don't pay again. Your bank shows it in about 5 minutes."

- **Button promise:** what this tap does, no more. Somebody else decides afterwards: "Request refund", not "Refund".
- **Read later:** an export, a mail or a receipt is opened weeks after, without the screen: full date, the thing's name, where it came from.
- **Translation:** one whole sentence with a gap for the value, never parts joined in code; plural forms handled. A button takes the form that buttons have in its language, as "Enregistrer" in French.
- **Word list:** the product's terms stand in DESIGN.md → Conventions, one word per thing.

## Tells

Soft unless marked. Scanner ids in brackets.

- Buzzwords [`buzzword`]: supercharge, unlock (the power / your), seamless, effortless, empower, elevate, streamline, revolutionize, next-level, game-changer, cutting-edge, all-in-one, unleash, harness power, world-class, best-in-class, "for modern teams", "in today's fast-paced world", "build the future".
- Cadence [`copy-cadence`]: forced contrast ("Not a calendar. A rhythm."), "No forms, no calls, only bread", "It's not just…", em-dash in every sentence, rhetorical openers ("Tired of…?"), "Whether you're X or Y…", "Say goodbye to…", adjective triplets, one claim repeated in a section.
- Generic CTAs [`generic-cta`]: "Get started", "Learn more", "Start now".
- Vague links [`vague-link`]: "Click here", "here", "Read more".
- Generic errors (Hard, `UX-H5`) [`generic-error`]: "Invalid input", "Something went wrong", "An error occurred", "Error".
- Happy talk [`happy-talk`, ◐]: "Welcome to…", "Use the form below", "Simply…", "Just click…".
- Confirmshaming [`confirmshaming`, **Hard**]: decline copy that mocks the user for saying no.
- "AI-powered" as the headline value, a sparkle beside it, "magic" for any automated step.

## Check

Before a pilot or handoff, read every visible string once against this file: swap test, tells, headings and labels, actions, links, errors, states, every fact real or labeled.
