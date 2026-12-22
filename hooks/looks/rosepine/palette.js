import { editorColors } from '../editor.js'

// Rosé Pine (github.com/rose-pine/rose-pine-theme, MIT).
// Its accents and words as published; the page goes darker than the original, for working at night, and
// the app's strongest text a little lighter, since the borders are drawn from it.
/** @type {import('../editor.js').EditorPalette} */
export const palette = {
  label: 'Rosé Pine',
  codeTheme: 'rose-pine',
  roles: { accent: '#ebbcba', danger: '#eb6f92', success: '#9ccfd8', warning: '#f6c177', pro: '#c4a7e7' },
  merged: '#c4a7e7',
  surfaces: ['#121019', '#191724', '#1f1d2e', '#26233a'],
  text: ['#e2e1f5', '#c5c2dc', '#9d99b8'],
  words: '#e0def4',
}

export const { theme, problems } = editorColors(palette)
