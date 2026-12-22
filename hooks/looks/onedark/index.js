import { editorStyle } from '../editor.js'
import { palette, problems, theme } from './palette.js'
import { POSTER, SCENE } from './scene.js'

/** @type {import('../types').Look} */
export default {
  id: 'onedark',
  label: 'One Dark',
  family: 'editor',
  description: 'The old Atom night, darker than the original: sky blue accent, violet headings, a pair of curly braces standing still on the left.',
  problems,
  args: {
    colors: theme,
    backdrop: { id: 'onedark', glass: { blur: 4, tint: '#13151a', opacity: 0.5 } },
    style: editorStyle(palette, { heading: '#c678dd', edge: '#61afef' }),
  },
  scene: {
    source: SCENE,
    poster: POSTER,
    alt: 'A flat, very dark field with a pair of curly braces in blue pixels on the left, small, faint and perfectly still',
  },
}
