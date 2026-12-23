import { makeColors } from '../../make-colors.js'
import { DARK_CODE } from '../dark-code.js'

// A meadow after dark: green-black grays, the warm yellow of fireflies for the accent.
export const { theme, problems } = makeColors({
  label: 'Lucciole',
  only: 'dark',
  codeTheme: { dark: DARK_CODE },
  roles: { accent: '#ffd84a', danger: '#ff7f6b', success: '#a2dd6e', warning: '#ffa857', pro: '#8fd8c4' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#070d0a',
        'surface-1': '#0b130f',
        'surface-2': '#101914',
        'surface-3': '#151f19',
        'text-primary': '#f0f3e4',
        'text-secondary': '#c9d2bd',
        'text-muted': '#98a58e',
      },
    },
    git: { added: '#a2dd6e', removed: '#ff7f6b', modified: '#ffa857', merged: '#8fd8c4' },
  },
})

// makeColors keeps an accent's hue and sets its lightness, which turns this one to olive as text: the
// steps that accent text and filled buttons read go back to the color itself, under black button text.
theme.inputs.dark['role-accent-300'] = '#ffd84a'
theme.inputs.dark['role-accent-fill'] = '#ffd84a'
theme.inputs.dark['role-accent-fill-hover'] = '#ffe27a'
theme.inputs.dark['role-accent-on'] = '#000000'
