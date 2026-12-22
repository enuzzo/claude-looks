import { editorColors } from '../editor.js'

// Tokyo Night (github.com/folke/tokyonight.nvim, Apache 2.0), the night variant.
// Its accents and words as published; the page goes darker than the original, for working at night, and
// the app's strongest text a little lighter, since the borders are drawn from it.
/** @type {import('../editor.js').EditorPalette} */
export const palette = {
  label: 'Tokyo',
  codeTheme: 'tokyo-night',
  roles: { accent: '#7aa2f7', danger: '#f7768e', success: '#9ece6a', warning: '#e0af68', pro: '#bb9af7' },
  merged: '#bb9af7',
  surfaces: ['#0c0e14', '#16161e', '#1a1b26', '#1f2335'],
  text: ['#dee3fa', '#a9b1d6', '#8a92b8'],
  words: '#c0caf5',
}

export const { theme, problems } = editorColors(palette)
