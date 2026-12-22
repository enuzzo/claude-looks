import { editorColors } from '../editor.js'

// Night Owl (github.com/sdras/night-owl-vscode-theme, MIT).
// Its accents and words as published; the page goes darker than the original, for working at night, and
// the app's strongest text a little lighter, since the borders are drawn from it.
/** @type {import('../editor.js').EditorPalette} */
export const palette = {
  label: 'Night Owl',
  codeTheme: 'night-owl',
  roles: { accent: '#82aaff', danger: '#ff5874', success: '#22da6e', warning: '#ffcb8b', pro: '#c792ea' },
  merged: '#c792ea',
  surfaces: ['#010e1a', '#011627', '#061f33', '#0b253a'],
  text: ['#eaeef5', '#b6c4d6', '#89a4bb'],
  words: '#d6deeb',
}

export const { theme, problems } = editorColors(palette)
