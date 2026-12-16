# Copy

Template copy gives page away faster than gradient. These rules cover every string skill writes: pilot and preview text, Final Prompt examples, states, labels.

## Draft copy and facts

- No copy supplied: write specific, realistic text from brief and user's description. Mark `[draft copy]` once per block: small tag in previews, comment in code. Never lorem ipsum or "Feature title here".
- Facts stay placeholders: numbers, prices, names, quotes, customer names, logos, capability or performance claims. Write `[needs real data: <what>]`. Draft copy never adds capability user did not describe.
- Confidential context stays generalized (`core/rules.md` → Privacy and accuracy).

## Voice

- Say what it does, for whom, with nouns from subject's world: "Plan tomorrow's crossing around the tide", not "Elevate your sailing experience".
- **Swap test:** competitor's name fits sentence? Rewrite it.
- One claim per sentence. Concrete before abstract. A number only when real.
- Match audience's register and user's language. Reuse product's own terms.
- Capitalization follows profile (GNOME: header capitalization for titles and header buttons). Web: sentence case. Title case on every heading is tell.

## Headings and labels

- Headings are statements, questions or verb phrases, key word first: "Pay an invoice", "When will my order ship?". Not "Invoice management" (`UX-S3`). Noun-only headings only on reference lists.
- At most three heading levels in content area. Siblings parallel.
- Labels, menu items and rows differ by first word: "Invoices · overdue", "Invoices · paid".
- No happy talk or instructions on primary path ("Welcome to…", "Use the form below…", "Simply click…"). A screen that needs instructions failed `UX-H2`: fix design, not copy.

## Actions

- Verb + object, naming outcome: "Create invoice", "Export CSV". Not "Submit", not "OK" where verb fits.
- Links make sense out of context: "Read the refund policy", not "Click here". Same text, same destination.
- One name through flow: "Publish" → toast "Published" → menu "Unpublish".
- Destructive confirmations name object, count and consequence: "Delete 3 invoices? This can't be undone." Buttons "Delete invoices" and "Cancel".
- Decline options are neutral: "Not now", "No thanks". Never confirmshaming, never double negative (`UX-H9`).
- Marketing CTAs name first real step: "Plan a trip", "See a sample report". Not "Get started", "Learn more".

## States

- **Errors:** what happened, why when known, how to fix, in field's terms ("Enter a date after today"), next to cause. Input kept. No apology, blame, "Oops" or bare codes (`UX-H5`).
- **Empty:** why it's empty, plus first action. First run, no results and cleared list each get their own copy.
- **Loading:** once pending state shows (`UX-H6`), name what is loading.
- **Success:** name object and what changed. No celebration for routine actions. A flow's end says what happens next.
- Drafted state strings carry `[draft copy]` too.

## Tells

Soft unless marked. Scanner ids in brackets.

- Buzzwords [`buzzword`]: supercharge, unlock (the power / your), seamless, effortless, empower, elevate, streamline, revolutionize, next-level, game-changer, cutting-edge, all-in-one, unleash, harness power, world-class, best-in-class, "for modern teams", "in today's fast-paced world", "build the future".
- Cadence [`copy-cadence`]: forced contrast ("Not a feature. A platform."), "No X. No Y. Just Z.", "It's not just…", em-dash in every sentence, "theater", rhetorical openers ("Tired of…?"), "Whether you're X or Y…", "Say goodbye to…", adjective triplets, one claim repeated in section.
- Generic CTAs [`generic-cta`]: "Get started", "Learn more", "Start now".
- Vague links [`vague-link`]: "Click here", "here", "Read more".
- Generic errors (Hard, `UX-H5`) [`generic-error`]: "Invalid input", "Something went wrong", "An error occurred", "Error".
- Happy talk [`happy-talk`, ◐]: "Welcome to…", "Use the form below", "Simply…", "Just click…".
- Confirmshaming [`confirmshaming`, **Hard**]: decline copy that mocks user for saying no.
- "AI-powered" as headline value, sparkle beside it, "magic" for any automated step.

## Check

Before pilot or handoff, read every visible string once: swap test, tells, front-loaded headings and labels, outcome-named actions, meaningful links, errors with fix, states covered, every fact real or labeled.
