import { editorColors } from '../editor.js'

// Dracula (github.com/dracula, MIT).
// Its accents and words as published. The page is the owner's: a very dark indigo blue in place of the gray, almost black.
// The app's strongest text is a little lighter than the words, since the borders are drawn from it.
/** @type {import('../editor.js').EditorPalette} */
export const palette = {
  label: 'Dracula',
  codeTheme: 'dracula',
  roles: { accent: '#bd93f9', danger: '#ff5555', success: '#50fa7b', warning: '#ffb86c', pro: '#ff79c6' },
  merged: '#8be9fd',
  surfaces: ['#070916', '#0e1124', '#11152a', '#181d38'],
  text: ['#fdfdfb', '#d0d1da', '#9aa3c7'],
  words: '#f8f8f2',
}

export const { theme, problems } = editorColors(palette)
