import { editorStyle } from '../editor.js'
import { palette, problems, theme } from './palette.js'
import { POSTER } from './scene.js'

/** @type {import('../types').Look} */
export default {
  id: 'kanagawa',
  label: 'Kanagawa',
  family: 'editor',
  description: 'Sumi ink and old paper: wave blue accent, orange headings, a plain page behind.',
  problems,
  args: {
    colors: theme,
    style: editorStyle(palette, { heading: '#ffa066', edge: '#7e9cd8' }),
  },
  poster: POSTER,
}
