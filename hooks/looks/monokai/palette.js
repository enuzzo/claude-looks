import { editorColors } from '../editor.js'

// Monokai, as VS Code ships it (MIT).
// Its accents and words as published; the page goes darker than the original, for working at night, and
// the app's strongest text a little lighter, since the borders are drawn from it.
/** @type {import('../editor.js').EditorPalette} */
export const palette = {
  label: 'Monokai',
  codeTheme: 'monokai',
  roles: { accent: '#66d9ef', danger: '#f92672', success: '#a6e22e', warning: '#fd971f', pro: '#ae81ff' },
  merged: '#ae81ff',
  surfaces: ['#131411', '#191a17', '#1e1f1c', '#272822'],
  text: ['#f8f8f2', '#cfcfc2', '#a09c86'],
  words: '#f8f8f2',
}

export const { theme, problems } = editorColors(palette)
