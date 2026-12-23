import { editorStyle } from '../editor.js'
import { palette, problems, theme } from './palette.js'
import { POSTER } from './scene.js'

/** @type {import('../types').Look} */
export default {
  id: 'tokyo',
  label: 'Tokyo',
  family: 'editor',
  description: 'Tokyo Night on navy, almost black: blue accent, cyan headings, a plain page behind.',
  problems,
  args: {
    colors: theme,
    style: editorStyle(palette, { heading: '#7dcfff', edge: '#7aa2f7' }),
  },
  poster: POSTER,
}
