# App inside another app

Browser extension, Shopify app, app in Claude or ChatGPT, Telegram or Zalo mini app, plugin in a design or office tool, widget on somebody else's site. The host draws the frame and sets the rules; a full web page inside it is wrong. Verified as of: 2026-12-31, hosts change often: open the row's link again before you use a number.

Contents: Loads · Not for · Required context · Six questions · Shared rules · Hosts · Declared and reversed hosts · Required states · Duties · Preview

## Loads

Stage 1: this file, `platforms/web/basics.md` and `products/web/application.md` (States only). The check: `platforms/duties/all.md`, `platforms/duties/web.md`, then → Duties here. `platforms/web/responsive.md`: its widths come from the host row, not from the device set. `platforms/web/look.md`: skipped where the host gives colors and type. The product's own pages outside the host (options page, landing page) are ordinary web.

Starting range (`direction/brief.md`): Safe. Character sits in the words, one accent and the empty state.

## Not for

A web page that only links to a host, a PWA, a web view inside your own app (`platforms/multi-target.md`), a bot with text alone.

## Required context

Host and surface (popup, panel, card, full page) · the one task done there · where the host's user comes from and goes back to · data it needs and the permission that takes · account of your own, or the host's · what lives on your own site instead.

## Six questions

Answer them from the host's row or guide before any layout. They decide more than style does.

1. **Frame:** what does the host draw (title, close, back, menu)? Never draw it twice.
2. **Box:** smallest and largest size, who scrolls, what covers the edges.
3. **Theme:** which colors and type the host hands over, and how a change of light and dark arrives while it is open.
4. **Depth:** where a second level goes: the host's back, a larger mode, or your own site.
5. **Asks:** which permission, asked at the moment it is needed, as narrow as the task.
6. **Review:** what the store rejects.

## Shared rules

- One column at the smallest width first. No sideways scroll, no scroll inside a scroll.
- One main action, two at most. The rest goes one level deeper.
- No logo, app name or main menu where the host already shows them. Brand lives in an accent, an icon, the words.
- The host's color variables with a fallback for each. No fixed color for text, surface or border.
- It can close at any moment: every input is saved as it is made, and reopening returns to it (`UX-H8`).
- Heights follow the content or the host's own value, never `100vh`.
- Menus, pickers and tooltips stay inside the box. Where they would be cut, show the options.
- Say who is asking when you ask for a sign-in or a payment: people trust the host, not you.

## Hosts

*Framed*: your page in their box. ◌ marks a cell no official page settled.

| host | box | host draws | colors and type | must | must not |
|---|---|---|---|---|---|
| **Claude** ([guide](https://claude.com/docs/connectors/building/mcp-apps/design-guidelines.md)) | from 320 px up; inline height follows content and is cut when too tall; `safeAreaInsets` | close in full screen; the message box stays visible | host variables (`--color-background-primary`, `--font-text-md-size`) | 2 actions at most and 4 to 5 data points on an inline card; 3 to 8 cards in a carousel; tap targets 44 pt; your own full-screen button; skeleton, not spinner | dropdowns, popovers, nested scroll, a chat input, drill-ins on an inline card |
| **ChatGPT** ([guide](https://developers.openai.com/plugins/concepts/ui-guidelines.md)) | inline up to the height of the phone's display area | your logo and name, close, message box | system font and colors; brand color on accents, badges and the primary button | 2 actions at most; 3 to 8 carousel items, each with an image and 1 action at most | own logo, own fonts even in full screen, tabs or deeper navigation in a card |
| **Chrome popup** ([action](https://developer.chrome.com/docs/extensions/reference/api/action)) | 25 × 25 to 800 × 600 px | toolbar button | none given: `prefers-color-scheme` | icon 16 DIP square; badge 4 characters | a long form or unsaved work: a click outside closes it |
| **Chrome side panel** | width is the user's choice; no minimum published ◌ | title and close | own | work at a narrow width; stay with one purpose | repeat the page beside it |
| **Firefox popup** ([MDN](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/user_interface/Popups)) | grows with content to 800 × 600 px; a fixed width in the overflow menu | toolbar button | own | hold at that fixed width | need it to stay open |
| **Safari popup** ([Apple](https://developer.apple.com/documentation/safariservices/optimizing-your-web-extension-for-safari)) | popover on Mac and iPad, sheet on iPhone *(secondary)* | sheet and close | `color-scheme: light dark` | touch as well as mouse; text that grows | hover-only actions |
| **Shopify admin** ([navigation](https://shopify.dev/docs/apps/design/navigation)) | full page in the admin | header with app icon, name, page title and actions | Polaris components | 7 items at most in the app nav, nouns; name 20 characters at most; one primary action a page; parent page in the breadcrumb slot | a Back button or breadcrumb in the body, main navigation in the page header, key work outside the admin |
| **Telegram** ([docs](https://core.telegram.org/bots/webapps)) | bottom items on `--tg-viewport-stable-height`; `--tg-safe-area-inset-*` and `--tg-content-safe-area-inset-*` | header, `BackButton`, `MainButton`, `SecondaryButton` | `--tg-theme-*`, new values on `themeChanged` | use the host's buttons; a label on every input and image | block the swipe that closes it without a real conflict |
| **Zalo** | ◌ | ◌ | ◌ | its [design guide](https://mini.zalo.me/documents/intro/zalo-mini-app-design-guidelines) could not be opened: read it, or ask the user for it | guess |

Another host (Figma, Teams, Office, VS Code, LINE, WeChat): the six questions, answered from its own guide, numbers only with a link (`products/unknown-device.md`).

## Declared and reversed hosts

- **Declared** (Slack messages, some work tools): you pick blocks, the host draws them. Design the order, the words and the actions; no colors, sizes or custom parts. A plain text version says the same, because some readers get only that.
- **Reversed** (your chat, booking or checkout widget on a customer's site): you are the guest on an unknown page. Offer color, radius, font and side as settings; bring your own styles in a shadow root; never cover the page's main action or cookie banner; close stays closed. A click on the page still reaches the page.

## Required states

Not signed in · no permission yet, and permission refused · nothing on this page for the extension to do · host offline · session of the host ended · smallest box with the longest text · light and dark changed while open · closed halfway and opened again.

## Duties

- works at the smallest size of its row and at 200% text, nothing cut off
- the whole task by keyboard; focus starts inside, and Esc or the host's close gives it back
- name, role and state for every control: the host's screen reader reads yours
- contrast holds on the host's light and dark surfaces, not only on yours
- asks for no permission before the feature that needs it
- everything a user made here can be found outside the host, or the app says it can't

## Preview

The true box size, light and dark, the host as a plain labelled grey frame. Never a copy of the host's screen. Say in Build Notes: "Not tried inside <host>."
