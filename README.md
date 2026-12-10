# terminal-look

A Claude Code mod that makes the Claude desktop app's Code tab look like the Claude Code terminal.

Fun little project as I was getting towards the end of my week, and the tokens were to spare.

- **Colours:** a near-black background, light grey text and orange highlights by default, or one of five other dark palettes (see below).
- **Type:** monospace text throughout, with square, bubble-free messages.
- **Your prompts:** bold, starting with `❯ `, in a band with a thin accent-coloured border.
- **Replies:** open with a white `●`, unless they start with a heading, list, quote, code block or table.
- **Tool calls:** a `●` beside each row: the palette's accent while running (orange by default), green when done, red on error, grey when interrupted.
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

## Palettes

Pick one with the mod's `palette` setting, offered when you install it:

| `palette` | Look |
|---|---|
| `terminal` (default) | Near-black with Claude orange |
| `catppuccin-mocha` | Catppuccin Mocha |
| `dracula` | Dracula |
| `nord` | Nord |
| `tokyo-night` | Tokyo Night |
| `gruvbox-dark` | Gruvbox Dark |

Each palette is built from that theme's published colours, and the tool-row dots and prompt border follow it. Every palette but `terminal` also switches code blocks to that theme's own highlighting (`terminal` keeps the app's). For a matching terminal, [Skynettheone/claude-themes](https://github.com/Skynettheone/claude-themes) has colour schemes for Windows Terminal, iTerm2, Ghostty, kitty, Alacritty and WezTerm.

The app shows one theme at a time, so don't run this mod alongside another theme mod: whichever sets its theme last wins.

## What it can't change

- Your messages stay on the right; the app's layout decides that.
- The terminal's "Churned for 1m 0s" line after each turn exists only in the terminal.
- Permission prompts, questions, code blocks and the message box keep the app's own look.
- Accessibility settings (an accessibility font, higher contrast) win over the mod's style.

## Credits

Palette colours come from [Catppuccin](https://github.com/catppuccin/catppuccin), [Dracula](https://draculatheme.com), [Nord](https://www.nordtheme.com), [Tokyo Night](https://github.com/enkia/tokyo-night-vscode-theme) and [Gruvbox](https://github.com/morhetz/gruvbox), each by its own authors.

## Licence

MIT
