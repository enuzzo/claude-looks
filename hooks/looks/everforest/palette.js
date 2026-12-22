import { editorColors } from '../editor.js'

// Everforest (github.com/sainnhe/everforest, MIT), dark and hard.
// Its accents and words as published; the page goes darker than the original, for working at night, and
// the app's strongest text a little lighter, since the borders are drawn from it.
/** @type {import('../editor.js').EditorPalette} */
export const palette = {
  label: 'Everforest',
  codeTheme: 'everforest-dark',
  roles: { accent: '#a7c080', danger: '#e67e80', success: '#83c092', warning: '#dbbc7f', pro: '#d699b6' },
  merged: '#7fbbb3',
  surfaces: ['#13171a', '#1a1f22', '#1e2326', '#272e33'],
  text: ['#f3efe7', '#c0b89f', '#9da9a0'],
  words: '#d3c6aa',
}

export const { theme, problems } = editorColors(palette)
