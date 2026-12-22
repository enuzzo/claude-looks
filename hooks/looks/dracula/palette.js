import { editorColors } from '../editor.js'

// Dracula (github.com/dracula, MIT).
// Its accents and words as published; the page goes darker than the original, for working at night, and
// the app's strongest text a little lighter, since the borders are drawn from it.
/** @type {import('../editor.js').EditorPalette} */
export const palette = {
  label: 'Dracula',
  codeTheme: 'dracula',
  roles: { accent: '#bd93f9', danger: '#ff5555', success: '#50fa7b', warning: '#ffb86c', pro: '#ff79c6' },
  merged: '#8be9fd',
  surfaces: ['#14151c', '#1a1b24', '#21222c', '#282a36'],
  text: ['#f8f8f2', '#d0d1da', '#9aa3c7'],
  words: '#f8f8f2',
}

export const { theme, problems } = editorColors(palette)
