# AI Chat and Agent Layout Archetypes

Read [index.md](index.md) first for the selection procedure.

### 1. Chat + artifact pane
- **Use when:** generative output that users edit or keep (documents, code, designs).
- **Structure:** conversation on one side; a versioned artifact, canvas, or document on the other; the artifact has its own toolbar, history, and export; the conversation can collapse.
- **Seen at:** Claude artifacts, ChatGPT canvas, Gemini Canvas.
- **Slop guard:** a sparkle avatar and gradient "AI" borders (already banned).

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
