# AI chat surface

Chat, assistant and agent interfaces: conversational input, streaming, tool or agent execution.

## Required context

Collect only what is missing: what the assistant or agent does, for whom · primary interaction (open chat, task assistant, acting agent) · visible tool calls, browsing, multi-step work? · inputs (text only, attachments, voice) · host product, if embedded.

Never invent assistant capabilities, tools, data access or sources.

## Decisions

Structure open: pick an archetype first (below; `apps/web/archetypes.md`), then fill it in.

- **Layout:** centered single column · sidebar with history · panel in a larger product · full-page dedicated
- **Entry state:** greeting with suggested prompts · blank input, no prompting · task or template picker
- **Messages:** simple bubbles · flat text with sender labels · rich cards (structured content, actions, previews)
- **Input:** text + send button · multiline, keyboard-shortcut send · attachments and voice
- **Streaming presentation:** whole words or lines (`craft/motion.md` → Eye comfort) · chunked, visible progress · non-streaming, full response at completion
- **Agent transparency:** response only · collapsed expandable step summary · expanded step timeline (tool calls, inputs, results). Both show reasoning summaries: models expose summaries, not raw chain of thought.
- **Action approval (acting agents):** confirm every consequential action · auto-run safe, confirm consequential · autonomous with undo and audit log
- **Output surface:** inline · side panel or canvas for long artifacts · both
- **Citations:** none · inline markers · expandable source list. Never present generated content as sourced without a real, verifiable citation.

Required, not a choice: a visible stop control, reachable at all times during generation. Streaming meets response-time limits (`craft/ux-rules.md` P8): acknowledge the send at once, show work started within 1 s, keep progress and stop visible for anything longer.

## Required states

Greeting or empty conversation · streaming · user-initiated stop · tool or agent step running · step failed · awaiting approval · long-running task progress · user message mid-run (queue or steer) · conversation or context limit reached · refusal or stated limitation · rate-limited or unavailable · network error and retry · scroll-to-latest after the user scrolled up · unsupported attachment type.

## Watch for

- A factual answer shows its source, and opening it keeps the answer in place.
- It says what it can do and that it can be wrong, near the input, not only in the terms.
- A wrong result is easy to edit, undo, retry or dismiss (`UX-H7`).
- An unclear request gets a question back, not a guess.
- An action outside the chat (send, buy, delete) is confirmed first (`UX-H7`).

## Emphasis

Show limitations and failures; never hide them silently.

## Archetypes

### Chat + artifact pane
**Use when:** generative output users edit or keep (documents, code, designs).
**Structure:** conversation one side; versioned artifact, canvas or document the other, with own toolbar, history, export; conversation collapses.
**Seen at:** Claude artifacts, ChatGPT canvas, Gemini Canvas.
**Slop guard:** sparkle avatar and gradient "AI" borders (`craft/anti-slop.md` → Soft tells, `apps/tells.md` → Web).

### Agent task queue / workspace
**Use when:** long-running agents doing multi-step work.
**Structure:** task list with explicit states (queued, running, needs approval, done, failed); per-task logs, diffs, artifacts; first-class approval gates; chat secondary.
**Seen at:** Devin, Cursor background agents, GitHub Copilot coding agent.
**Slop guard:** fake streaming terminal logs as theater; pulsing "thinking" dot instead of real progress.

### Copilot sidebar in an existing app
**Use when:** AI assists inside a host product, not as the product.
**Structure:** resizable side panel reading current selection or record; actions write back to the host with preview and undo; host stays primary.
**Seen at:** Microsoft 365 Copilot, Notion AI, Figma AI.
**Slop guard:** floating corner chat bubble knowing nothing about the page.

### Search-answer page
**Use when:** answering questions over the web or a corpus.
**Structure:** query on top; answer with inline source markers; sources list or cards; follow-ups drawn from the answer; raw results reachable.
**Seen at:** perplexity.ai, Google AI Mode, Kagi Assistant.
**Slop guard:** generic suggestion chips not drawn from the answer.

### Inline / ambient AI
**Use when:** AI should feel like an editor feature, not a conversation.
**Structure:** ghost-text suggestions, slash commands, selection toolbars with transforms, diff previews accepted by key.
**Seen at:** Cursor and Copilot tab completion, Notion "/ai", Google Docs "Help me write".
**Slop guard:** an "AI" badge on every control.

### Voice / live session
**Use when:** real-time voice or camera interaction.
**Structure:** one dominant state indicator (listening, thinking, speaking) driven by audio; live transcript; interrupt and mute always reachable.
**Seen at:** ChatGPT voice mode, Gemini Live.
**Slop guard:** decorative glowing orb unrelated to the real audio.
