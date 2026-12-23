import { editorColors } from '../editor.js'

// Tokyo Night (github.com/folke/tokyonight.nvim, Apache 2.0), the night variant.
// Its accents and words as published. The page is the owner's: a very dark navy blue, almost black.
// The app's strongest text is a little lighter than the words, since the borders are drawn from it.
/** @type {import('../editor.js').EditorPalette} */
export const palette = {
  label: 'Tokyo',
  codeTheme: 'tokyo-night',
  roles: { accent: '#7aa2f7', danger: '#f7768e', success: '#9ece6a', warning: '#e0af68', pro: '#bb9af7' },
  merged: '#bb9af7',
  surfaces: ['#040a15', '#0b1424', '#0e182a', '#15223a'],
  text: ['#eef1fd', '#a9b1d6', '#8a92b8'],
  words: '#c0caf5',
}

export const { theme, problems } = editorColors(palette)
