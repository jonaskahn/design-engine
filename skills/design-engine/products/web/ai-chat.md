# AI chat surface

Chat, assistant and agent interfaces: conversational input, streaming, tool or agent execution.

## Required context

Collect only what is missing: what the assistant or agent does, for whom · primary interaction (open chat, task assistant, acting agent) · visible tool calls, browsing, multi-step work? · inputs (text only, attachments, voice) · host product, if embedded.

Never invent assistant capabilities, tools, data access or sources.

## Decisions

- **Layout:** centered single column · sidebar with history · panel in a larger product · full-page dedicated
- **Entry state:** greeting with suggested prompts · blank input, no prompting · task or template picker
- **Messages:** simple bubbles · flat text with sender labels · rich cards (structured content, actions, previews)
- **Input:** text + send button · multiline, keyboard-shortcut send · attachments and voice
- **Streaming presentation:** whole words or lines (`elements/motion.md` → Eye comfort) · chunked, visible progress · non-streaming, full response at completion
- **Agent transparency:** response only · collapsed expandable step summary · expanded step timeline (tool calls, inputs, results). Both show reasoning summaries: models expose summaries, not raw chain of thought.
- **Action approval (acting agents):** confirm every consequential action · auto-run safe, confirm consequential · autonomous with undo and audit log
- **Output surface:** inline · side panel or canvas for long artifacts · both
- **Citations:** none · inline markers · expandable source list. Never present generated content as sourced without a real, verifiable citation.

Required, not a choice: a visible stop control, reachable at all times during generation. Streaming meets `UX-H6`: acknowledge the send at once, keep progress and stop visible.

## Required states

Greeting or empty conversation · streaming · user-initiated stop · tool or agent step running · step failed · awaiting approval · long-running task progress · user message mid-run (queue or steer) · conversation or context limit reached · refusal or stated limitation · rate-limited or unavailable · network error and retry · scroll-to-latest after the user scrolled up · unsupported attachment type.

## Watch for

- A factual answer shows its source, and opening it keeps the answer in place.
- It says what it can do and that it can be wrong, near the input, not only in the terms.
- A wrong result is easy to edit, undo, retry or dismiss (`UX-H7`).
- An unclear request gets a question back, not a guess.
- An action outside the chat that cannot be undone (send, buy, delete for good) is confirmed first; a reversible one has undo (`UX-H7`).

## Emphasis

Show limitations and failures; never hide them silently.

## Archetypes

Page structure open: pick first, `products/web/layouts.md` → AI chat. Chat + artifact pane · Agent task queue / workspace · Copilot sidebar in an existing app · Search-answer page · Inline / ambient AI · Voice / live session.
