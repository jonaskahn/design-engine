# Email

Marketing, newsletter or transactional email. Constraints below are hard. Say plainly the output is HTML email markup, not a web page.

## Intake carve-out

From `direction/intake.md` use only composition character, density, typography, imagery. Theme: Dark mode, below. Palette: `direction/palette.md`. Skip motion, device priority, control shapes: clients lack animation, viewport layout, arbitrary CSS shapes.

## Constraints

State up front:
- tables, inline CSS; no external stylesheets, no JavaScript;
- classic Outlook for Windows renders with the Word engine (no flexbox, grid, border-radius, CSS background images), still common in B2B; new Outlook renders like a browser. Use tables plus MSO conditional comments unless client data shows classic Outlook is negligible;
- installed fonts only (system or web-safe), ending in Arial or Georgia and a generic; a web font is never required;
- background images unreliable: never critical content on them;
- Gmail clips long mail: keep markup lean (`platforms/email.md` → Images and limits);
- meaningful alt text on every image: many clients block images by default.

## Required context

Collect only what is missing: type · sender, audience · primary action (click-through, purchase, account confirmation) · modules with real copy or labeled placeholders · brand assets as email-safe images.

Never invent sender claims, offers or transactional details.

## Decisions

**Width:** single column, fluid up to 600 px, with a fixed 600 px table for classic Outlook (**Recommended**) · fixed 600 px, only when every reader uses desktop Outlook.

**Modules:** preheader · logo header · hero image or headline · body blocks · primary CTA · product or content grid · legal footer with unsubscribe link. Marketing and newsletters also need a one-click `List-Unsubscribe` header (RFC 8058; Gmail, Yahoo, Microsoft bulk-sender rules).

**CTA:** a link styled as a button, with padding classic Outlook understands (**Recommended**) · table-cell button, when classic Outlook leads.

**Images:** text-led (**Recommended**) · image-led with blocked-images text fallback.

**Dark mode:** tolerate forced inversion: transparent PNG logo, no pure-black text on transparent background (**Recommended**) · also an explicit dark scheme, where clients support it.

## Required states

Images blocked (fallback text, alt) · forced dark inversion · narrow mobile viewport · plain-text version · preheader truncation. Duties: `platforms/contract-email.md`.

## Tells

Beyond the generic catalog: full-bleed gradient hero carrying critical copy · critical text baked into images · CTA working only with images on.

## Verification tools

Render in Gmail web and app, Apple Mail, classic and new Outlook, via testing service or real inboxes; images-off and dark-mode passes; size under Gmail clip limit; validate plain-text part.
