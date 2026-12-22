import { editorColors } from '../editor.js'

// Catppuccin Mocha (github.com/catppuccin/catppuccin, MIT).
// Its accents and words as published; the page goes darker than the original, for working at night, and
// the app's strongest text a little lighter, since the borders are drawn from it.
/** @type {import('../editor.js').EditorPalette} */
export const palette = {
  label: 'Mocha',
  codeTheme: 'catppuccin-mocha',
  roles: { accent: '#f5c2e7', danger: '#f38ba8', success: '#a6e3a1', warning: '#fab387', pro: '#cba6f7' },
  merged: '#cba6f7',
  surfaces: ['#11111b', '#181825', '#1b1b29', '#1e1e2e'],
  text: ['#dde3f8', '#bac2de', '#9399b2'],
  words: '#cdd6f4',
}

export const { theme, problems } = editorColors(palette)
