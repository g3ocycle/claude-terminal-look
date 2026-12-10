import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Palettes for the terminal look. Each is built from its theme's published
// colours (see the README for credits), shaped for makeColors: four surfaces,
// darkest first, three text greys and five role colours.

type Hex = `#${string}`

type Palette = {
  label: string
  surfaces: [Hex, Hex, Hex, Hex]
  text: [primary: Hex, secondary: Hex, muted: Hex]
  accent: Hex
  danger: Hex
  success: Hex
  warning: Hex
  pro: Hex
  /** The app's code highlighting theme of the same name; absent keeps the app's own. */
  code?: string
}

const PALETTES = {
  terminal: {
    label: 'Terminal',
    surfaces: ['#0c0c0c', '#141414', '#1a1a1a', '#202020'],
    text: ['#e6e6e6', '#bdbdbd', '#9a9a9a'],
    accent: '#d97757', danger: '#e06c75', success: '#4eba65', warning: '#e5c07b', pro: '#b48ead',
  },
  'catppuccin-mocha': {
    label: 'Catppuccin Mocha',
    surfaces: ['#11111b', '#181825', '#1e1e2e', '#232334'],
    text: ['#cdd6f4', '#bac2de', '#a6adc8'],
    accent: '#89b4fa', danger: '#f38ba8', success: '#a6e3a1', warning: '#f9e2af', pro: '#cba6f7',
    code: 'catppuccin-mocha',
  },
  dracula: {
    label: 'Dracula',
    surfaces: ['#191a21', '#21222c', '#282a36', '#2c2e3b'],
    text: ['#f8f8f2', '#e2e2dc', '#a9b0d6'],
    accent: '#bd93f9', danger: '#ff5555', success: '#50fa7b', warning: '#f1fa8c', pro: '#ff79c6',
    code: 'dracula',
  },
  nord: {
    label: 'Nord',
    surfaces: ['#242933', '#2a303b', '#2e3440', '#323946'],
    text: ['#eceff4', '#d8dee9', '#aeb7c6'],
    accent: '#88c0d0', danger: '#bf616a', success: '#a3be8c', warning: '#ebcb8b', pro: '#b48ead',
    code: 'nord',
  },
  'tokyo-night': {
    label: 'Tokyo Night',
    surfaces: ['#16161e', '#1a1b26', '#1f2030', '#222336'],
    text: ['#c0caf5', '#a9b1d6', '#8b93b8'],
    accent: '#7aa2f7', danger: '#f7768e', success: '#9ece6a', warning: '#e0af68', pro: '#bb9af7',
    code: 'tokyo-night',
  },
  'gruvbox-dark': {
    label: 'Gruvbox Dark',
    surfaces: ['#1d2021', '#232627', '#282828', '#2c2c2c'],
    text: ['#ebdbb2', '#d5c4a1', '#a89984'],
    accent: '#fe8019', danger: '#fb4934', success: '#b8bb26', warning: '#fabd2f', pro: '#d3869b',
    code: 'gruvbox-dark-medium',
  },
  'catppuccin-frappe': {
    label: 'Catppuccin Frappé',
    surfaces: ['#232634', '#292c3c', '#303446', '#343849'],
    text: ['#c6d0f5', '#b5bfe2', '#a5adce'],
    accent: '#8caaee', danger: '#e78284', success: '#a6d189', warning: '#e5c890', pro: '#ca9ee6',
    code: 'catppuccin-frappe',
  },
  'catppuccin-macchiato': {
    label: 'Catppuccin Macchiato',
    surfaces: ['#181926', '#1e2030', '#24273a', '#282b3e'],
    text: ['#cad3f5', '#b8c0e0', '#a5adcb'],
    accent: '#8aadf4', danger: '#ed8796', success: '#a6da95', warning: '#eed49f', pro: '#c6a0f6',
    code: 'catppuccin-macchiato',
  },
  'rose-pine': {
    label: 'Rosé Pine',
    surfaces: ['#191724', '#1f1d2e', '#232136', '#26233a'],
    text: ['#e0def4', '#c4c1db', '#908caa'],
    accent: '#c4a7e7', danger: '#eb6f92', success: '#9ccfd8', warning: '#f6c177', pro: '#ebbcba',
    code: 'rose-pine',
  },
  kanagawa: {
    label: 'Kanagawa',
    surfaces: ['#16161d', '#1a1a22', '#1f1f28', '#23232d'],
    text: ['#dcd7ba', '#c8c093', '#a6a69c'],
    accent: '#7e9cd8', danger: '#e46876', success: '#98bb6c', warning: '#e6c384', pro: '#957fb8',
    code: 'kanagawa-wave',
  },
  'ayu-mirage': {
    label: 'Ayu Mirage',
    surfaces: ['#1c212b', '#1f2430', '#242936', '#282e3b'],
    text: ['#cccac2', '#b8b4a8', '#8a9199'],
    accent: '#ffcc66', danger: '#f28779', success: '#d5ff80', warning: '#ffd173', pro: '#dfbfff',
  },
  everforest: {
    label: 'Everforest',
    surfaces: ['#232a2e', '#272e33', '#2d353b', '#323c41'],
    text: ['#e6dcc3', '#bfb59c', '#9da9a0'], // main text a touch brighter than Everforest's #d3c6aa, so the app will paint it
    accent: '#a7c080', danger: '#e67e80', success: '#83c092', warning: '#dbbc7f', pro: '#d699b6',
    code: 'everforest-dark',
  },
  poimandres: {
    label: 'Poimandres',
    surfaces: ['#171922', '#1b1e28', '#1f2330', '#232735'],
    text: ['#e4f0fb', '#a6accd', '#8a90b0'],
    accent: '#5de4c7', danger: '#d0679d', success: '#5fb3a1', warning: '#fffac2', pro: '#fcc5e9',
    code: 'poimandres',
  },
} satisfies Record<string, Palette>

type PaletteName = keyof typeof PALETTES

const MONO = { fontFamily: ['code'], fontSize: 14, lineHeight: 21 } as const

// One palette's whole look: colours from makeColors, and the terminal's type and rows.
function lookFor(p: Palette) {
  const [s0, s1, s2, s3] = p.surfaces
  const [primary, secondary, muted] = p.text
  const { theme, problems } = makeColors({
    label: `Terminal (${p.label})`,
    only: 'dark',
    ...(p.code === undefined ? {} : { codeTheme: { dark: p.code } }),
    roles: { accent: p.accent, danger: p.danger, success: p.success, warning: p.warning, pro: p.pro },
    dark: {
      gray: {
        anchors: {
          'surface-0': s0, 'surface-1': s1, 'surface-2': s2, 'surface-3': s3,
          'text-primary': primary, 'text-secondary': secondary, 'text-muted': muted,
        },
      },
    },
  })
  const style: ThemeSetArgs['style'] = {
    Text: MONO,
    Heading: { fontFamily: ['code'], fontWeight: 'bold' },
    // No bubble: a plain band on the terminal's own background.
    UserMessage: { ...MONO, fontWeight: 'bold', color: primary, backgroundColor: s2, borderColor: p.accent, borderWidth: 1, radius: 0, paddingX: 8, paddingY: 4, shadow: 'none' },
    AssistantMessage: { ...MONO, radius: 0, shadow: 'none' },
    ToolUse: { fontFamily: ['code'], color: primary },
  }
  const backdrop = { color: s0 }

  return { full: { colors: theme, backdrop, style } as ThemeSetArgs, plain: { colors: theme, backdrop } as ThemeSetArgs, problems }
}

// The terminal's prompt mark. Unlike ">", the app never reads it as a quote.
const PROMPT = '❯ '
const DOT = '●'

// Markdown that a "● " in front would break: headings, lists, quotes, code, tables.
const STARTS_BLOCK = /^(#|[-*+] |\d+[.)] |>|```|~~~|\|)/

// Words for the working line, in the terminal's spirit, while the app says only "Working".
const VERBS = ['Churning', 'Pondering', 'Brewing', 'Tinkering', 'Mulling', 'Whirring', 'Noodling', 'Simmering', 'Puzzling', 'Crunching']
let verb = VERBS[0]!
let lastWord = ''

const drawsHere = (surface: string) => surface === 'desktop'

export const register: Register = (on, options) => {
  const name = String(options.palette ?? 'terminal')
  const palette: Palette = name in PALETTES ? PALETTES[name as PaletteName] : PALETTES.terminal
  const { full, plain, problems } = lookFor(palette)
  // Tool dots: accent while running, green when done, red on error, muted when interrupted.
  const RUNNING = palette.accent
  const DONE = palette.success
  const FAILED = palette.danger
  const STOPPED = palette.text[2]

  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    try {
      await $.theme.set(full)
    } catch (error) {
      // An older build that refuses `style` still gets the colours.
      $.ui.log(String(error))
      await $.theme.set(plain)
    }

    return next(e)
  })

  // Your prompts get the terminal's "❯ ".
  on('ui.render', { component: 'UserMessage' }, ($, e, next) => {
    const p = e.props
    // Typed by the person: the app sends prompts as the SDK host's ('sdk'), the phone through 'bridge'.
    const kind = p.origin.kind
    const isOwn = (kind === 'composer' || kind === 'sdk' || kind === 'bridge' || kind === 'unclassified')
      && p.task === undefined && p.from === undefined

    if (!drawsHere(e.surface) || !isOwn || p.text.startsWith(PROMPT)) {
      return next(e)
    }

    return next({ ...e, props: { ...e.props, text: `${PROMPT}${e.props.text}` } })
  })

  // A reply opens with the terminal's white "● ".
  on('ui.render', { component: 'AssistantMessage' }, ($, e, next) => {
    const p = e.props

    if (!drawsHere(e.surface) || !p.isFirstOfReply || p.isSummary || p.text.startsWith(DOT) || STARTS_BLOCK.test(p.text)) {
      return next(e)
    }

    return next({ ...e, props: { ...p, text: `${DOT} ${p.text}` } })
  })

  // The working line: "✻ Churning…", or "✻" before the step the app names.
  on('ui.render', { component: 'Spinner' }, ($, e, next) => {
    if (!drawsHere(e.surface)) {
      return next(e)
    }
    const p = e.props

    // A new verb each time the app goes back to plain "Working".
    if (p.word === 'Working' && lastWord !== 'Working') {
      verb = VERBS[Math.floor(Math.random() * VERBS.length)] ?? verb
    }
    lastWord = p.word
    const word = p.word === 'Working' ? verb : p.word

    return next({ ...e, props: { ...p, word: `✻ ${word}` } })
  })

  // Tool rows get a ●, coloured by the call's state.
  on('ui.render', { component: 'ToolUse' }, async ($, e, next) => {
    if (!drawsHere(e.surface)) {
      return next(e)
    }
    const { Box, Text } = $.ui.resolve(e)
    const p = e.props
    const color = p.isRunning ? RUNNING : p.isErrored ? FAILED : p.isInterrupted ? STOPPED : DONE

    return (
      <Box flexDirection="row" gap={1}>
        <Text color={color}>{DOT}</Text>
        {await next(e)}
      </Box>
    )
  })
}
