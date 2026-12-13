# Copy

Template copy gives a page away faster than a gradient. These rules cover every string the skill writes: pilot and preview text, examples in the Final Prompt, states, labels.

## Draft copy and facts

- No copy supplied: write specific, realistic text from the brief and the user's own description. Mark `[draft copy]` once per block: a small tag in previews, a comment in code. Never lorem ipsum or "Feature title here".
- Facts stay placeholders: numbers, prices, names, quotes, customer names, logos, capability or performance claims. Write `[needs real data: <what>]`. Draft copy never adds a capability the user did not describe.
- Confidential context stays generalized (`kernel/rules.md` → Privacy and accuracy).

## Voice

- Say what it does and for whom, with nouns from the subject's world: "Plan tomorrow's crossing around the tide", not "Elevate your sailing experience".
- **Swap test:** a competitor's name fits the sentence? Rewrite it.
- One claim per sentence. Concrete before abstract. A number only when it is real.
- Match the audience's register and the user's language. Reuse the terms the product already uses.
- Capitalization follows the profile (GNOME: header capitalization for titles and header buttons). Web: sentence case. Title case on every heading is a tell.

## Headings and labels

- Headings are statements, questions or verb phrases, key word first: "Pay an invoice", "When will my order ship?". Not "Invoice management" (`UX-S3`). Noun-only headings only on reference lists.
- At most three heading levels in a content area. Parallel structure among siblings.
- Labels, menu items and rows differ by their first word: "Invoices · overdue", "Invoices · paid".
- No happy talk, no instructions on the primary path ("Welcome to…", "Use the form below…", "Simply click…"). A screen that needs instructions failed `UX-H2`: fix the design, not the copy.

## Actions

- Verb + object, naming the outcome: "Create invoice", "Export CSV". Not "Submit", not "OK" where a verb fits.
- Links make sense out of context: "Read the refund policy", not "Click here". Same text, same destination.
- One name through the flow: "Publish" → toast "Published" → menu "Unpublish".
- Destructive confirmations name object, count and consequence: "Delete 3 invoices? This can't be undone." Buttons "Delete invoices" and "Cancel".
- Decline options are neutral: "Not now", "No thanks". Never confirmshaming, never a double negative (`UX-H9`).
- Marketing CTAs name the first real step: "Plan a trip", "See a sample report". Not "Get started", "Learn more".

## States

- **Errors:** what happened, why when known, how to fix, in the field's own terms ("Enter a date after today"), next to the cause. Input kept. No apology, no blame, no "Oops", no bare codes (`UX-H5`).
- **Empty:** why it's empty plus the first action. First run, no results and a cleared list each get their own copy.
- **Loading:** once the pending state shows (`UX-H6`), name what is loading.
- **Success:** name the object and what changed. No celebration for routine actions. The end of a flow says what happens next.
- Drafted state strings carry `[draft copy]` too.

## Tells

Soft unless marked. Scanner ids in brackets.

- Buzzwords [`buzzword`]: supercharge, unlock (the power / your), seamless, effortless, empower, elevate, streamline, revolutionize, next-level, game-changer, cutting-edge, all-in-one, unleash, harness the power, world-class, best-in-class, "for modern teams", "in today's fast-paced world", "build the future".
- Cadence [`copy-cadence`]: forced contrast ("Not a feature. A platform."), "No X. No Y. Just Z.", "It's not just…", an em-dash in every sentence, "theater", rhetorical openers ("Tired of…?"), "Whether you're X or Y…", "Say goodbye to…", adjective triplets, the same claim repeated in one section.
- Generic CTAs [`generic-cta`]: "Get started", "Learn more", "Start now".
- Vague links [`vague-link`]: "Click here", "here", "Read more".
- Generic errors (Hard, `UX-H5`) [`generic-error`]: "Invalid input", "Something went wrong", "An error occurred", "Error".
- Happy talk [`happy-talk`, ◐]: "Welcome to…", "Use the form below", "Simply…", "Just click…".
- Confirmshaming [`confirmshaming`, **Hard**]: decline copy that mocks the user for saying no.
- "AI-powered" as the headline value, a sparkle beside it, "magic" for any automated step.

## Check

Before a pilot or handoff, read every visible string once: swap test, tells, headings and labels front-loaded, actions named by outcome, links meaningful, errors with a fix, states covered, every fact real or labeled.
