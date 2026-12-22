import { editorColors } from '../editor.js'

// One Dark, from Atom (MIT), as One Dark Pro carries it.
// Its accents and words as published; the page goes darker than the original, for working at night, and
// the app's strongest text a little lighter, since the borders are drawn from it.
/** @type {import('../editor.js').EditorPalette} */
export const palette = {
  label: 'One Dark',
  codeTheme: 'one-dark-pro',
  roles: { accent: '#61afef', danger: '#e06c75', success: '#98c379', warning: '#e5c07b', pro: '#c678dd' },
  merged: '#c678dd',
  surfaces: ['#13151a', '#1a1d22', '#21252b', '#282c34'],
  text: ['#eaecef', '#abb2bf', '#8f97a6'],
  words: '#d7dae0',
}

export const { theme, problems } = editorColors(palette)
