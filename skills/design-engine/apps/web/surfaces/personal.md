# Personal surface

Contents: Required context · Decisions · Archetypes

## Required context

Collect only what is missing:

- the person's name or a placeholder;
- role, identity, or positioning statement;
- intended audience and desired impression;
- work, projects, writing, résumé, biography, or other required content;
- primary action, such as viewing work, contacting, hiring, following, or downloading a résumé;
- available portrait, project imagery, résumé, social links, and brand assets.

Never invent: biography, employers, clients, project outcomes, contact details, or social accounts.

## Decisions

Page structure open: pick an archetype first (Archetypes below, procedure in `apps/web/archetypes.md`). The decisions below fill it in.

### Hero format

- Full-screen photography or visual background
- Large headline with a supporting image
- Headline-only minimal composition
- Split text-and-visual layout
- Interface- or project-preview-led composition
- Motion- or video-led introduction

### Hero emphasis

- Name
- Role or identity
- Value statement
- Name and role equally

### Navigation

- Very simple top navigation
- Transparent floating navigation
- Solid fixed navigation
- Side navigation
- Minimal or deferred navigation in the first screen

Ask about navigation only when the content volume makes the choice consequential.

### Work presentation

- Large visual showcases
- Card grid
- Vertical list
- Timeline
- Alternating editorial layout

Clarify the project detail path when relevant: inline summary, dedicated case-study page, modal, or external link.

### Contact presentation

- Short invitation with one button
- Contact cards
- Social links with email
- Full contact section with supporting copy

Protect private contact details when the prompt will be sent to an external tool; retain labeled placeholders unless the user approves otherwise.

## Archetypes

### 1. Index / list-first portfolio
- **Use when:** designers and engineers with many projects.
- **Structure:** a typographic list of projects (year, client, role, discipline) as the homepage; sort and filter; each row links to a case study.
- **Seen at:** many studio sites (Pentagram's work index is the large-scale version).
- **Slop guard:** an image preview that follows the cursor on hover is now a reflex. Prefer static thumbnails, or reveal on focus as well as hover.

### 2. Swiss grid portfolio
- **Use when:** type-led practitioners whose craft is layout.
- **Structure:** a visible modular grid used for real alignment, one type family, scale contrast as the only hierarchy.
- **Seen at:** Swiss-style studio sites; Experimental Jetset-style indexes.
- **Slop guard:** decorative grid lines drawn on the background without content following them.

### 3. Single-page CV
- **Use when:** job seekers and consultants; the reader wants facts fast.
- **Structure:** name, role, location, contact on the first line; experience, selected work, writing, and skills as plain sections; printable stylesheet.
- **Seen at:** many engineers' personal pages.
- **Slop guard:** skill bars and percentage rings.

### 4. Digital garden / notebook
- **Use when:** writers and researchers publishing evolving notes.
- **Structure:** notes with growth stages (seedling → evergreen), backlinks, a topic index, dates of last tending, no feed pressure.
- **Seen at:** maggieappleton.com, Andy Matuschak's notes (stacked panes).
- **Slop guard:** a fake graph view with no real link data.

### 5. Desktop / OS metaphor
- **Use when:** playful personal brands where exploration is the point.
- **Structure:** windows, icons, and a dock that open projects; real keyboard and focus support; a plain-list fallback for screen readers and small screens.
- **Seen at:** various creative coders' sites; poolsuite.net.
- **Slop guard:** fake window dots (Soft tell, `craft/anti-slop.md` → Soft tells) used as decoration on an otherwise normal site. Commit fully or not at all.

### 6. Now page + writing hub
- **Use when:** people who mostly write and want a home that changes.
- **Structure:** a short "what I'm doing now" paragraph with its date, then latest writing, then a project list; RSS prominent.
- **Seen at:** nownownow.com members, many indie-web sites.
- **Slop guard:** a hero headline about "crafting digital experiences".
