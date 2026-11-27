import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Warm Parchment: warm parchment by day, matte espresso-charcoal by night.
// Forest green is the accent; oxblood marks errors, crimson warnings, olive success, plum extras.
const { theme, problems } = makeColors({
  label: 'Warm Parchment',
  light: {
    roles: { accent: '#2b7350', danger: '#a42424', success: '#4a6b1f', warning: '#c0392b', pro: '#70357d' },
    gray: {
      anchors: {
        'surface-0': '#f3ede0', // Parchment Cream (page)
        'surface-1': '#f7f2e8', // between page and card
        'surface-2': '#fbf8f1', // Elevated Cream (cards, panels)
        'text-primary': '#1e1a17', // Charcoal Ink
        'text-secondary': '#3f362d',
        'text-muted': '#665b4c', // Warm Umber
      },
    },
  },
  dark: {
    roles: { accent: '#3f9a6e', danger: '#bf3434', success: '#9cbf5a', warning: '#d9483f', pro: '#a263b4' },
    gray: {
      anchors: {
        'surface-0': '#161310', // Matte Charcoal
        'surface-1': '#1c1814', // Smoked Charcoal
        'surface-2': '#201c17', // Espresso Charcoal
        'surface-3': '#2c261f', // Dark Umber
        'text-primary': '#f2eadc', // Warm Cream
        'text-secondary': '#d3c8b6',
        'text-muted': '#a49885', // Warm Stone
      },
    },
  },
})

// Per-mode message colors: your messages sit on an elevated card.
const inputs = theme.inputs as Record<'light' | 'dark', Record<string, string>>
inputs.light = { ...inputs.light, 'bg-user-message': '#fbf8f1', 'text-user-message': '#1e1a17' }
inputs.dark = { ...inputs.dark, 'bg-user-message': '#2c261f', 'text-user-message': '#f2eadc' }

const COLORS: ThemeSetArgs = { colors: theme }

// Editorial type: bold serif headings, quiet hairline cards, a subtle ink offset shadow.
const LOOK: ThemeSetArgs = {
  ...COLORS,
  style: {
    Heading: { fontFamily: ['serif'], fontWeight: 'bold', letterSpacing: 0 },
    UserMessage: {
      backgroundColor: 'bg-user-message',
      color: 'text-user-message',
      borderColor: '#8a7658',
      borderWidth: 1,
      radius: 4,
      paddingX: 14,
      paddingY: 10,
      shadow: { x: 2, y: 2, blur: 0, color: '#1e1a1724' },
    },
    ToolUse: { fontFamily: ['sans'], radius: 4 },
  },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    let set
    try {
      set = await $.theme.set(LOOK)
    } catch (error) {
      $.ui.log(String(error))
      set = await $.theme.set(COLORS)
    }

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })
}
