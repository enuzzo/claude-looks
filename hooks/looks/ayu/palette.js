import { editorColors } from '../editor.js'

// Ayu dark (github.com/ayu-theme, MIT).
// Its accents and words as published; the page goes darker than the original, for working at night, and
// the app's strongest text a little lighter, since the borders are drawn from it.
/** @type {import('../editor.js').EditorPalette} */
export const palette = {
  label: 'Ayu',
  codeTheme: 'ayu-dark',
  roles: { accent: '#ffb454', danger: '#f07178', success: '#aad94c', warning: '#ff8f40', pro: '#d2a6ff' },
  merged: '#d2a6ff',
  surfaces: ['#0a0d13', '#0d1017', '#141821', '#1b1f29'],
  text: ['#eeebe3', '#bfbdb6', '#8b919c'],
  words: '#e9e5da',
}

export const { theme, problems } = editorColors(palette)
