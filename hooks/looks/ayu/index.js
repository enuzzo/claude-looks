import { editorStyle } from '../editor.js'
import { palette, problems, theme } from './palette.js'
import { POSTER } from './scene.js'

/** @type {import('../types').Look} */
export default {
  id: 'ayu',
  label: 'Ayu',
  family: 'editor',
  description: 'Clean and almost black: amber accent, sky headings, a plain page behind.',
  problems,
  args: {
    colors: theme,
    style: editorStyle(palette, { heading: '#59c2ff', edge: '#ffb454' }),
  },
  poster: POSTER,
}
