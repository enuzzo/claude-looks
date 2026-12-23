import { makeColors } from '../../make-colors.js'
import { DARK_CODE } from '../dark-code.js'

// A near-black violet night with an acid lime accent, the lime of netmilk.ch: cream type on the netmilk.ch ink.
export const { theme, problems } = makeColors({
  label: 'Acid',
  only: 'dark',
  codeTheme: { dark: DARK_CODE },
  roles: { accent: '#c6ed07', danger: '#ff6b85', success: '#5fe0a6', warning: '#ffb84d', pro: '#ff7ad2' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0b0812',
        'surface-1': '#0f0c18',
        'surface-2': '#14101f',
        'surface-3': '#191526',
        'text-primary': '#f4efe6',
        'text-secondary': '#d0cad2',
        'text-muted': '#a29bab',
      },
    },
    git: { added: '#5fe0a6', removed: '#ff6b85', modified: '#ffb84d', merged: '#ff7ad2' },
  },
})

// makeColors keeps an accent's hue and sets its lightness, which turns this one to olive as text: the
// steps that accent text and filled buttons read go back to the color itself, under black button text.
theme.inputs.dark['role-accent-300'] = '#c6ed07'
theme.inputs.dark['role-accent-fill'] = '#c6ed07'
theme.inputs.dark['role-accent-fill-hover'] = '#d8ff2e'
theme.inputs.dark['role-accent-on'] = '#000000'
