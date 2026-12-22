import { editorStyle } from '../editor.js'
import { palette, problems, theme } from './palette.js'
import { POSTER } from './scene.js'

/** @type {import('../types').Look} */
export default {
  id: 'rosepine',
  label: 'Rosé Pine',
  family: 'editor',
  description: 'Muted rose and pine after sunset: rose accent, iris headings, a plain page behind.',
  problems,
  args: {
    colors: theme,
    style: editorStyle(palette, { heading: '#c4a7e7', edge: '#ebbcba' }),
  },
  poster: POSTER,
}
