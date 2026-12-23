import { editorColors } from '../editor.js'

// Gruvbox (github.com/morhetz/gruvbox, MIT), dark and hard.
// Its accents and words as published. The page is the owner's: a very dark teal in place of the brown, with the quieter texts to match, almost black.
// The app's strongest text is a little lighter than the words, since the borders are drawn from it.
/** @type {import('../editor.js').EditorPalette} */
export const palette = {
  label: 'Gruvbox',
  codeTheme: 'gruvbox-dark-hard',
  roles: { accent: '#fabd2f', danger: '#fb4934', success: '#b8bb26', warning: '#fe8019', pro: '#d3869b' },
  merged: '#d3869b',
  // dark mustard and dark olive are browns: selections and diffs take the theme's blue and aqua instead
  tints: { accent: '#83a598', success: '#8ec07c' },
  surfaces: ['#031112', '#07191a', '#0c2122', '#122d2f'],
  text: ['#f7f4e8', '#bacfce', '#84a3a2'],
  words: '#ebdbb2',
}

export const { theme, problems } = editorColors(palette)
