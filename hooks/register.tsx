import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// A terminal at night: near-black surfaces, light grey text, Claude orange.
const { theme, problems } = makeColors({
  label: 'Terminal',
  only: 'dark',
  roles: { accent: '#d97757', danger: '#e06c75', success: '#4eba65', warning: '#e5c07b', pro: '#b48ead' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0c0c0c',
        'surface-1': '#141414',
        'surface-2': '#1a1a1a',
        'surface-3': '#202020',
        'text-primary': '#e6e6e6',
        'text-secondary': '#bdbdbd',
        'text-muted': '#9a9a9a',
      },
    },
  },
})

const MONO = { fontFamily: ['code'], fontSize: 14, lineHeight: 21 } as const

const STYLE: ThemeSetArgs['style'] = {
  Text: MONO,
  Heading: { fontFamily: ['code'], fontWeight: 'bold' },
  // No bubble: a plain line on the terminal's own background.
  UserMessage: { ...MONO, fontWeight: 'bold', color: '#ffffff',backgroundColor: '#1a1a1a', radius: 0, paddingX: 8, paddingY: 4, shadow: 'none' },
  AssistantMessage: { ...MONO, radius: 0, shadow: 'none' },
  ToolUse: { fontFamily: ['code'], color: '#e6e6e6' },
}

const LOOK: ThemeSetArgs = { colors: theme, backdrop: { color: '#0c0c0c' }, style: STYLE }

const ORANGE = '#d97757'
const GREEN = '#4eba65'
const RED = '#e06c75'
const GREY = '#9a9a9a'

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

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    try {
      await $.theme.set(LOOK)
    } catch (error) {
      // An older build that refuses `style` still gets the colours.
      $.ui.log(String(error))
      await $.theme.set({ colors: theme, backdrop: { color: '#0c0c0c' } })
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

  // Tool rows get a ●: orange while running, green when done, red on error.
  on('ui.render', { component: 'ToolUse' }, async ($, e, next) => {
    if (!drawsHere(e.surface)) {
      return next(e)
    }
    const { Box, Text } = $.ui.resolve(e)
    const p = e.props
    const color = p.isRunning ? ORANGE : p.isErrored ? RED : p.isInterrupted ? GREY : GREEN

    return (
      <Box flexDirection="row" gap={1}>
        <Text color={color}>{DOT}</Text>
        {await next(e)}
      </Box>
    )
  })
}
