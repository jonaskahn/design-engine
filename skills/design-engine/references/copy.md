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

## Actions

- Verb + object, naming the outcome: "Create invoice", "Book a table", "Export CSV". Not "Submit", "Click here", or an "OK" where a verb fits.
- One name through the whole flow: "Publish" → toast "Published" → menu "Unpublish".
- Destructive confirmations name the object and the count: "Delete 3 invoices?" with "Delete" and "Cancel".
- Marketing CTAs name the first real step ("Plan a trip", "See a sample report"), not "Get started" or "Learn more".

## States

- **Errors:** what happened, why when known, and how to fix it. No apology, no blame, no "Oops", no bare error codes.
- **Empty states:** why it is empty, plus the first action. A first run, no results, and a cleared list each get different copy.
- **Loading:** after about 2 s, say what is loading.
- **Success:** name the object and what changed. No celebration language for routine actions.

## Tells (soft, scanner ids in brackets)

- Buzzwords [`buzzword`]: supercharge, unlock (the power / your), seamless, effortless, empower, elevate (your / the), streamline, revolutionize, next-level, game-changer, cutting-edge, all-in-one, unleash, harness the power, world-class, best-in-class, "for modern teams", "in today's fast-paced world", "build the future".
- Cadence [`copy-cadence`]: forced contrast ("Not a feature. A platform."), "No X. No Y. Just Z.", "It's not just…", an em-dash in every sentence, calling things "theater", rhetorical openers ("Tired of…?"), "Whether you're X or Y…", "Say goodbye to…", adjective triplets ("fast, simple, powerful"), the same claim repeated inside one section.
- Generic CTAs [`generic-cta`]: "Get started", "Learn more", "Start now".
- "AI-powered" as the headline value, a sparkle next to it, and "magic" for any automated step.

## Check

Before showing a pilot or handing off, read every visible string once: the swap test, the tells above, actions named by outcome, states covered, and every fact either real or labeled.
