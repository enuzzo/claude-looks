import { editorColors } from '../editor.js'

// Solarized dark (github.com/altercation/solarized, MIT).
// Its accents and words as published; the page goes darker than the original, for working at night, and
// the app's strongest text a little lighter, since the borders are drawn from it.
/** @type {import('../editor.js').EditorPalette} */
export const palette = {
  label: 'Solarized',
  codeTheme: 'solarized-dark',
  roles: { accent: '#268bd2', danger: '#dc322f', success: '#859900', warning: '#b58900', pro: '#d33682' },
  merged: '#6c71c4',
  surfaces: ['#00141a', '#001d25', '#00242e', '#002b36'],
  text: ['#fcfaf7', '#b9c3bf', '#93a1a1'],
  words: '#eee8d5',
}

export const { theme, problems } = editorColors(palette)
