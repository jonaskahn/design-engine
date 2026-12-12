# Copy

Words are part of the design, and template copy gives a page away faster than a gradient. These rules cover every string the skill writes: pilot and preview text, examples inside the Final Prompt, empty and error states, and labels.

## Draft copy and facts

- **Draft copy.** When the user has not supplied copy, write specific, realistic text from the brief and the user's own description of the product. Mark it `[draft copy]` once per block: a small visible tag in previews, a comment in code. Never write lorem ipsum, "Feature title here", or "Lorem dashboard".
- **Facts stay placeholders.** Numbers, prices, names, quotes, customer names, logos, and claims of capability or performance are never drafted. They stay `[needs real data: <what>]`. Draft copy never adds a capability the user did not describe.
- Confidential context stays generalized (`SKILL.md` → Privacy and accuracy).

## Voice

- Say what it does and for whom, with nouns from the subject's world: "Plan tomorrow's crossing around the tide", not "Elevate your sailing experience".
- **Swap test:** if a competitor's name fits the sentence, rewrite it.
- One claim per sentence. Concrete before abstract. A number only when it is real.
- Match the audience's register and the user's language. Mirror the terms the product already uses.
- **Capitalization** follows the platform profile (GNOME, for example, uses header capitalization for titles and header buttons, and sentence case elsewhere). On web, sentence case by default; title case on every heading is a tell.

## Headings and labels

- Headings are statements, questions, or verb phrases in the user's words, with the key word first: "Pay an invoice", "When will my order ship?", not "Invoice management" or "Shipping information" (`UX-S3`). Noun-only headings only where the page is a reference list.
- At most three heading levels in a content area, with parallel structure among siblings.
- Labels, menu items, and list rows are distinguishable by their first word: "Invoices · overdue", "Invoices · paid", not "Overdue invoices", "Paid invoices" in a long menu.
- No happy talk and no instructions on the primary path: no "Welcome to…", "Use the form below to…", "Simply click…". If a screen needs instructions to be used, the design failed `UX-H2`; fix the design, not the copy.

## Actions

- Verb + object, naming the outcome: "Create invoice", "Book a table", "Export CSV". Not "Submit", or an "OK" where a verb fits.
- Links make sense out of context: "Read the refund policy", not "Click here" or "here"; and two links with the same text go to the same place.
- One name through the whole flow: "Publish" → toast "Published" → menu "Unpublish".
- Destructive confirmations name the object, the count, and the consequence: "Delete 3 invoices? This can't be undone." with "Delete invoices" and "Cancel". The confirm button repeats the verb.
- Decline options are neutral: "Not now", "No thanks". Never confirmshaming ("No, I don't want to save money"), never a double negative (`UX-H9`).
- Marketing CTAs name the first real step ("Plan a trip", "See a sample report"), not "Get started" or "Learn more".

## States

- **Errors:** what happened, why when known, and how to fix it, in the field's own terms ("Enter a date after today"), next to the cause. The user's input stays. No apology, no blame, no "Oops", no bare error codes, and never "Invalid input" or "Something went wrong" without a next step (`UX-H5`).
- **Empty states:** why it is empty, plus the first action. A first run, no results, and a cleared list each get different copy.
- **Loading:** after about 2 s, say what is loading.
- **Success:** name the object and what changed. No celebration language for routine actions. The end of a flow says what happens next (closure, P9).
- Draft-copy marking applies to this microcopy too: empty, error, and success strings drafted by the skill carry `[draft copy]`.

## Tells (soft, scanner ids in brackets)

- Buzzwords [`buzzword`]: supercharge, unlock (the power / your), seamless, effortless, empower, elevate (your / the), streamline, revolutionize, next-level, game-changer, cutting-edge, all-in-one, unleash, harness the power, world-class, best-in-class, "for modern teams", "in today's fast-paced world", "build the future".
- Cadence [`copy-cadence`]: forced contrast ("Not a feature. A platform."), "No X. No Y. Just Z.", "It's not just…", an em-dash in every sentence, calling things "theater", rhetorical openers ("Tired of…?"), "Whether you're X or Y…", "Say goodbye to…", adjective triplets ("fast, simple, powerful"), the same claim repeated inside one section.
- Generic CTAs [`generic-cta`]: "Get started", "Learn more", "Start now".
- Vague links [`vague-link`]: "Click here", "here", "Read more" as link text.
- Generic errors [`generic-error`]: "Invalid input", "Something went wrong", "An error occurred", "Error" alone.
- Happy talk [`happy-talk`, calibrating]: "Welcome to…", "Use the form below", "Simply…", "Just click…".
- Confirmshaming [`confirmshaming`, Hard]: decline copy that mocks the user for saying no.
- "AI-powered" as the headline value, a sparkle next to it, and "magic" for any automated step.

## Check

Before showing a pilot or handing off, read every visible string once: the swap test, the tells above, headings and labels front-loaded, actions named by outcome, links meaningful, errors with a fix, states covered, and every fact either real or labeled.
