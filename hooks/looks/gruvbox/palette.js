import { editorColors } from '../editor.js'

// Gruvbox (github.com/morhetz/gruvbox, MIT), dark and hard.
// Its accents and words as published; the page goes darker than the original, for working at night, and
// the app's strongest text a little lighter, since the borders are drawn from it.
/** @type {import('../editor.js').EditorPalette} */
export const palette = {
  label: 'Gruvbox',
  // warm code on #121212, darker than the chat
  codeTheme: 'vitesse-dark',
  roles: { accent: '#fabd2f', danger: '#fb4934', success: '#b8bb26', warning: '#fe8019', pro: '#d3869b' },
  merged: '#d3869b',
  surfaces: ['#121415', '#181a1b', '#1d2021', '#282828'],
  text: ['#f6efdd', '#d5c4a1', '#a89984'],
  words: '#ebdbb2',
}

export const { theme, problems } = editorColors(palette)
