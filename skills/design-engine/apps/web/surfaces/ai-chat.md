# AI chat surface

Contents: Required context · Decisions · Required states · Emphasis · Archetypes

Use for chat, assistant, and agent interfaces: conversational input, streaming responses, and tool or agent execution surfaces.

## Required context

Collect only what is missing:

- what the assistant or agent does and its intended user;
- primary interaction: open-ended chat, task-specific assistant, or agent that takes actions;
- whether the agent calls tools, browses, or executes multi-step work visibly;
- input types supported: text only, attachments, voice;
- existing product surface this is embedded in, if any.

Never invent: assistant capabilities, tools, data access, or sources.

## Decisions

Page structure open: pick an archetype first (Archetypes below, procedure in `apps/web/archetypes.md`). The decisions below fill it in.

### Layout

- Centered single column
- Sidebar with conversation history
- Embedded panel within a larger product
- Full-page dedicated experience

### Entry state

- Greeting with suggested prompts
- Blank input, no prompting
- Task or template picker

### Message presentation

- Simple bubble-style messages
- Flat text with sender labels, no bubbles
- Rich message cards (structured content, actions, previews)

### Input and control

- Text input with send button
- Multiline input with keyboard-shortcut send
- Attachment and voice input support

Requirement, not a choice: a visible stop control that stays reachable at all times during generation. Streaming is this surface's answer to the response-time limits (`craft/ux-rules.md` P8): acknowledge the send at once, show that work started within 1 s, and keep visible progress plus the stop control for anything longer.

### Streaming presentation

- Streaming in whole words or lines (`craft/motion.md` → Eye comfort)
- Chunked streaming with visible progress
- Non-streaming, full response on completion

### Agent transparency

- Response only
- Collapsed step summary with a reasoning summary, expandable
- Expanded step timeline (tool calls, inputs, results) with reasoning summaries

Models expose reasoning as summaries, not raw chain of thought; design for summaries.

### Action approval (for agents that take actions)

- Confirm every consequential action
- Auto-run safe actions, confirm consequential ones
- Autonomous with undo and an audit log

### Output surface

- Inline in the conversation
- Side panel or canvas for long artifacts
- Both

### Citations and sourcing

- No citations
- Inline citation markers
- Expandable source list

Never present generated content as sourced without a real, verifiable citation.

## Required states

- Greeting or empty conversation
- Streaming in progress
- User-initiated stop
- Tool or agent step running
- Tool or agent step failed
- Awaiting user approval
- Long-running task progress
- User message sent mid-run (queue or steer)
- Conversation or context limit reached
- Refusal or stated limitation
- Rate-limited or unavailable
- Network error and retry
- Scroll-to-latest when the user has scrolled up
- Unsupported attachment type

## Emphasis

Make limitations and failures visible rather than silently hidden.

## Archetypes

### 1. Chat + artifact pane
- **Use when:** generative output that users edit or keep (documents, code, designs).
- **Structure:** conversation on one side; a versioned artifact, canvas, or document on the other; the artifact has its own toolbar, history, and export; the conversation can collapse.
- **Seen at:** Claude artifacts, ChatGPT canvas, Gemini Canvas.
- **Slop guard:** a sparkle avatar and gradient "AI" borders (Soft tells, `craft/anti-slop.md` → Soft tells and `apps/tells.md` → Web).

### 2. Agent task queue / workspace
- **Use when:** long-running agents doing multi-step work.
- **Structure:** a task list with explicit states (queued, running, needs approval, done, failed); per-task logs, diffs, and artifacts; approval gates as first-class UI; chat is secondary.
- **Seen at:** Devin, Cursor background agents, GitHub Copilot coding agent sessions.
- **Slop guard:** fake streaming terminal logs as theater, and a pulsing "thinking" dot standing in for real progress.

### 3. Copilot sidebar in an existing app
- **Use when:** AI assists inside a host product rather than being the product.
- **Structure:** a resizable side panel that reads the current selection or record; actions write back into the host UI with preview and undo; the host stays primary.
- **Seen at:** Microsoft 365 Copilot, Notion AI, Figma AI.
- **Slop guard:** a floating chat bubble in the corner that knows nothing about the page.

### 4. Search-answer page
- **Use when:** question answering over the web or a corpus.
- **Structure:** query on top, a cited answer with inline source markers, a sources list or cards, follow-up suggestions drawn from the answer, a way to see raw results.
- **Seen at:** perplexity.ai, Google AI Mode, Kagi Assistant.
- **Slop guard:** generic suggestion chips not drawn from the answer.

### 5. Inline / ambient AI
- **Use when:** AI should feel like an editor feature, not a conversation.
- **Structure:** ghost-text suggestions, slash commands, selection toolbars with transform actions, diff previews accepted by key.
- **Seen at:** Cursor and Copilot tab completion, Notion "/ai", Google Docs "Help me write".
- **Slop guard:** an "AI" badge on every control.

### 6. Voice / live session
- **Use when:** real-time voice or camera interaction.
- **Structure:** one dominant state indicator (listening, thinking, speaking) built from the audio signal; a live transcript; interrupt and mute controls that are always reachable.
- **Seen at:** ChatGPT voice mode, Gemini Live.
- **Slop guard:** a decorative glowing orb unrelated to the actual audio.
