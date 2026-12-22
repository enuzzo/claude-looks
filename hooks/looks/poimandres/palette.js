import { editorColors } from '../editor.js'

// Poimandres (github.com/drcmda/poimandres-theme, MIT).
// Its accents and words as published; the page goes darker than the original, for working at night, and
// the app's strongest text a little lighter, since the borders are drawn from it.
/** @type {import('../editor.js').EditorPalette} */
export const palette = {
  label: 'Poimandres',
  codeTheme: 'poimandres',
  roles: { accent: '#add7ff', danger: '#d0679d', success: '#5de4c7', warning: '#fffac2', pro: '#f087bd' },
  merged: '#f087bd',
  surfaces: ['#0f1117', '#14161e', '#171922', '#1b1e28'],
  text: ['#e4f0fb', '#a6accd', '#868cad'],
  words: '#e4f0fb',
}

export const { theme, problems } = editorColors(palette)
