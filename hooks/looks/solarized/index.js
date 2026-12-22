import { editorStyle } from '../editor.js'
import { palette, problems, theme } from './palette.js'
import { POSTER } from './scene.js'

/** @type {import('../types').Look} */
export default {
  id: 'solarized',
  label: 'Solarized',
  family: 'editor',
  description: 'Deep teal, darker than the original: blue accent, cyan headings, a plain page behind.',
  problems,
  args: {
    colors: theme,
    style: editorStyle(palette, { heading: '#2aa198', edge: '#268bd2' }),
  },
  poster: POSTER,
}
