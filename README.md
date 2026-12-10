# terminal-look

A Claude Code mod that makes the Claude desktop app's Code tab look like the Claude Code terminal.

Fun little project as I was getting towards the end of my week, and the tokens were to spare.

- **Colours:** a near-black background, light grey text and orange highlights (a dark-only look).
- **Type:** monospace text throughout, with square, bubble-free messages.
- **Your prompts:** bold, starting with `❯ `.
- **Replies:** open with a white `●`, unless they start with a heading, list, quote, code block or table.
- **Tool calls:** a `●` beside each row: orange while running, green when done, red on error, grey when interrupted.
- **Working line:** `✻ Churning…` (or another word) while Claude works, or `✻` before the step the app names.

It only changes the desktop app. In a terminal, the mod does nothing.

## Install

At the prompt of a terminal session:

```
/plugin install terminal-look --marketplace g3ocycle/claude-terminal-look
```

From a shell:

```
claude plugin install terminal-look --marketplace g3ocycle/claude-terminal-look
```

In the desktop app, where `/plugin` does not run: click **+** next to the prompt box, then **Plugins**, **Add marketplace** with `g3ocycle/claude-terminal-look`, then **Add plugin**.

Answer `y` to add the marketplace, then pick the user scope so the look applies to every session.

## What it can't change

- Your messages stay on the right; the app's layout decides that.
- The terminal's "Churned for 1m 0s" line after each turn exists only in the terminal.
- Permission prompts, questions, code blocks and the message box keep the app's own look.
- Accessibility settings (an accessibility font, higher contrast) win over the mod's style.

## Licence

MIT
