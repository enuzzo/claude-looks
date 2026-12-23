import { editorColors } from '../editor.js'

// Monokai, as VS Code ships it (MIT).
// Its accents and words as published. The page is the owner's: a very dark petrol blue in place of the brown, with the quieter texts to match, almost black.
// The app's strongest text is a little lighter than the words, since the borders are drawn from it.
/** @type {import('../editor.js').EditorPalette} */
export const palette = {
  label: 'Monokai',
  codeTheme: 'monokai',
  roles: { accent: '#66d9ef', danger: '#f92672', success: '#a6e22e', warning: '#fd971f', pro: '#ae81ff' },
  merged: '#ae81ff',
  surfaces: ['#040e15', '#08161f', '#0d1d28', '#142936'],
  text: ['#f8f8f2', '#c2ced4', '#879eaa'],
  words: '#f8f8f2',
}

export const { theme, problems } = editorColors(palette)
