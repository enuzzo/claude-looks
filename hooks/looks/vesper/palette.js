import { editorColors } from '../editor.js'

// Vesper (github.com/raunofreiberg/vesper, MIT); it has three colors, so warning and pro are added here.
// Its accents and words as published; the page goes darker than the original, for working at night, and
// the app's strongest text a little lighter, since the borders are drawn from it.
/** @type {import('../editor.js').EditorPalette} */
export const palette = {
  label: 'Vesper',
  codeTheme: 'vesper',
  roles: { accent: '#ffc799', danger: '#ff8080', success: '#99ffe4', warning: '#ffb066', pro: '#cdb4ff' },
  merged: '#cdb4ff',
  surfaces: ['#0c0c0c', '#121212', '#171717', '#1e1e1e'],
  text: ['#ffffff', '#c9c9c9', '#a0a0a0'],
  words: '#ffffff',
}

export const { theme, problems } = editorColors(palette)
