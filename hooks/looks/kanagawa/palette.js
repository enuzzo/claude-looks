import { editorColors } from '../editor.js'

// Kanagawa (github.com/rebelot/kanagawa.nvim, MIT), its wave variant.
// Its accents and words as published; the page goes darker than the original, for working at night, and
// the app's strongest text a little lighter, since the borders are drawn from it.
/** @type {import('../editor.js').EditorPalette} */
export const palette = {
  label: 'Kanagawa',
  codeTheme: 'kanagawa-wave',
  roles: { accent: '#7e9cd8', danger: '#e46876', success: '#98bb6c', warning: '#e6c384', pro: '#957fb8' },
  merged: '#957fb8',
  surfaces: ['#111117', '#16161d', '#1a1a22', '#1f1f28'],
  text: ['#eae7d6', '#c8c093', '#a09e90'],
  words: '#dcd7ba',
}

export const { theme, problems } = editorColors(palette)
