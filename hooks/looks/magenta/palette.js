import { makeColors } from '../../make-colors.js'
import { DARK_CODE } from '../dark-code.js'

// A plum-black night with the hot magenta netmilk.ch uses on dark, and its lime for what went well.
export const { theme, problems } = makeColors({
  label: 'Magenta',
  only: 'dark',
  codeTheme: { dark: DARK_CODE },
  roles: { accent: '#ff4fc8', danger: '#ff6f6f', success: '#b9e234', warning: '#ffb84d', pro: '#8fa8ff' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0c0611',
        'surface-1': '#110a18',
        'surface-2': '#160e1f',
        'surface-3': '#1b1326',
        'text-primary': '#f6ecf5',
        'text-secondary': '#d5c6d6',
        'text-muted': '#a896ad',
      },
    },
    git: { added: '#b9e234', removed: '#ff6f6f', modified: '#ffb84d', merged: '#b99bff' },
  },
})
