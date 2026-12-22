import { editorStyle } from '../editor.js'
import { palette, problems, theme } from './palette.js'
import { POSTER } from './scene.js'

/** @type {import('../types').Look} */
export default {
  id: 'onedark',
  label: 'One Dark',
  family: 'editor',
  description: 'The old Atom night, darker than the original: sky blue accent, violet headings, a plain page behind.',
  problems,
  args: {
    colors: theme,
    style: editorStyle(palette, { heading: '#c678dd', edge: '#61afef' }),
  },
  poster: POSTER,
}
