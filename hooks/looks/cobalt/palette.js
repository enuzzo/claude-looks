import { makeColors } from '../../make-colors.js'
import { DARK_CODE } from '../dark-code.js'

// A blue-black night with the electric blue of the netmilk.ch highlight, and its pink as a spark.
export const { theme, problems } = makeColors({
  label: 'Cobalt',
  only: 'dark',
  codeTheme: { dark: DARK_CODE },
  roles: { accent: '#7da2ff', danger: '#ff6b85', success: '#5fdcc0', warning: '#ffc266', pro: '#ff7ac8' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#070918',
        'surface-1': '#0b0e20',
        'surface-2': '#101428',
        'surface-3': '#151930',
        'text-primary': '#ecf0ff',
        'text-secondary': '#c5cce8',
        'text-muted': '#949dc2',
      },
    },
    git: { added: '#5fdcc0', removed: '#ff6b85', modified: '#ffc266', merged: '#ff7ac8' },
  },
})
