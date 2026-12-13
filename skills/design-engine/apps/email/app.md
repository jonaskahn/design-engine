# Email

Marketing, newsletter or transactional email. Rendering is fundamentally different from a web page: the constraints below are hard requirements. State plainly that the output is HTML email markup, not a web page.

## Intake carve-out

From `_shared/direction/intake.md` use only: composition character, density, typography, imagery. Theme: Dark mode, below. Palette through `_shared/direction/palette.md`. Skip motion, device priority and control shapes: email clients don't support animation, viewport layout or arbitrary CSS control shapes. No motion file, no archetypes.

## Constraints

State up front:
- table-based layout with inline CSS; no external stylesheets;
- no JavaScript;
- classic Outlook for Windows renders with the Word engine (no flexbox, grid, border-radius or CSS background images) and is still common in B2B inboxes. New Outlook renders like a browser. Use tables plus MSO conditional comments unless the audience's client data shows classic Outlook is negligible;
- web-safe font stack only, with a defined fallback order;
- background images are unreliable: never carry critical content on them;
- Gmail clips messages over about 102 KB: keep markup lean;
- every image needs meaningful alt text: many clients block images by default.

## Required context

Collect only what is missing:
- email type: marketing campaign, newsletter or transactional;
- sender and audience;
- primary action: click-through, purchase, account confirmation;
- content modules, with real copy or labeled placeholders;
- brand assets as email-safe image files.

Never invent sender claims, offers or transactional details.

## Decisions

**Width and structure:** single column, fixed 600 px (**Recommended**, broadest compatibility) · hybrid fluid with a max width.

**Modules:** preheader text · header with logo · hero image or headline · body blocks · primary CTA button · product or content grid · legal footer with an unsubscribe link. Marketing and newsletter mail also needs a one-click `List-Unsubscribe` header (RFC 8058), required by bulk-sender rules at Gmail, Yahoo and Microsoft.

**CTA:** bulletproof table-based button (**Recommended**) · plain styled link.

**Images:** image-led with a text fallback for images-blocked view · minimal imagery, text-led for reliability.

**Dark mode:** tolerate client-forced inversion (transparent PNG logo, no pure-black text on transparent background) · explicit dark scheme via supported meta tags · none, accept default rendering.

## Required states

Images blocked (fallback text and alt) · forced dark-mode inversion · narrow mobile viewport · plain-text version · preheader truncation.

## Tells

Added to the generic catalog:
- a full-bleed gradient hero image that carries the critical copy
- critical text baked into images
- a CTA that only works with images on

## Verification tools

Render in the main clients (Gmail web and app, Apple Mail, classic and new Outlook) through a testing service or real inboxes; images-off and dark-mode passes; check the size stays under the Gmail clip limit; validate the plain-text part.
