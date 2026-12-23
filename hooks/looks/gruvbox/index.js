import { editorStyle } from '../editor.js'
import { palette, problems, theme } from './palette.js'
import { POSTER } from './scene.js'

/** @type {import('../types').Look} */
export default {
  id: 'gruvbox',
  label: 'Gruvbox',
  family: 'editor',
  description: 'Retro and warm on near black: mustard accent, orange headings, a plain page behind.',
  problems,
  args: {
    colors: theme,
    style: editorStyle(palette, { heading: '#fe8019', edge: '#fabd2f' }),
  },
  poster: POSTER,
}
