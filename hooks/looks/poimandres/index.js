import { editorStyle } from '../editor.js'
import { palette, problems, theme } from './palette.js'
import { POSTER } from './scene.js'

/** @type {import('../types').Look} */
export default {
  id: 'poimandres',
  label: 'Poimandres',
  family: 'editor',
  description: 'Storm-blue and minimal, darker than the original: pale sky accent, mint headings, a plain page behind.',
  problems,
  args: {
    colors: theme,
    style: editorStyle(palette, { heading: '#5de4c7', edge: '#add7ff' }),
  },
  poster: POSTER,
}
