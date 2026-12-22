import { editorColors } from '../editor.js'

// Nord (github.com/nordtheme/nord, MIT).
// Its accents and words as published; the page goes darker than the original, for working at night, and
// the app's strongest text a little lighter, since the borders are drawn from it.
/** @type {import('../editor.js').EditorPalette} */
export const palette = {
  label: 'Nord',
  codeTheme: 'nord',
  roles: { accent: '#88c0d0', danger: '#bf616a', success: '#a3be8c', warning: '#ebcb8b', pro: '#b48ead' },
  merged: '#b48ead',
  surfaces: ['#14171d', '#1b1f26', '#232831', '#2b303b'],
  text: ['#fbfcfd', '#d8dee9', '#9aa5ba'],
  words: '#eceff4',
}

export const { theme, problems } = editorColors(palette)
