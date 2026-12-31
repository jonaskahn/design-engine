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

- **Unknown result:** say that you don't know yet and what is safe to do: "We can't confirm the payment. Don't pay again, check in 5 minutes." Never "failed".
- **Partly failed:** name only what failed: "Retry 3 uploads", not "Retry".
- **Button promise:** a button never promises more than the tap does: "Request refund", not "Refund".
- **Alone in the world:** an export, notification or receipt makes sense without the screen: who, what, when.
- **Causes:** never name a cause the system can't know. "Check your connection" only when it is offline.
- **Translation:** whole sentences, never glued pieces; plural forms handled. Buttons use the language's own button form: "Rechnung erstellen" in German.
- **Word list:** the product's terms stand in DESIGN.md → Conventions, one word per thing.

## Tells

Soft unless marked. Scanner ids in brackets.

- Buzzwords [`buzzword`]: supercharge, unlock (the power / your), seamless, effortless, empower, elevate, streamline, revolutionize, next-level, game-changer, cutting-edge, all-in-one, unleash, harness power, world-class, best-in-class, "for modern teams", "in today's fast-paced world", "build the future".
- Cadence [`copy-cadence`]: forced contrast ("Not a feature. A platform."), "No X. No Y. Just Z.", "It's not just…", em-dash in every sentence, "theater", rhetorical openers ("Tired of…?"), "Whether you're X or Y…", "Say goodbye to…", adjective triplets, one claim repeated in a section.
- Generic CTAs [`generic-cta`]: "Get started", "Learn more", "Start now".
- Vague links [`vague-link`]: "Click here", "here", "Read more".
- Generic errors (Hard, `UX-H5`) [`generic-error`]: "Invalid input", "Something went wrong", "An error occurred", "Error".
- Happy talk [`happy-talk`, ◐]: "Welcome to…", "Use the form below", "Simply…", "Just click…".
- Confirmshaming [`confirmshaming`, **Hard**]: decline copy that mocks the user for saying no.
- "AI-powered" as the headline value, a sparkle beside it, "magic" for any automated step.

## Check

Before a pilot or handoff, read every visible string once against this file: swap test, tells, headings and labels, actions, links, errors, states, every fact real or labeled.
