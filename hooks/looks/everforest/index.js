import { editorStyle } from '../editor.js'
import { palette, problems, theme } from './palette.js'
import { POSTER, SCENE } from './scene.js'

/** @type {import('../types').Look} */
export default {
  id: 'everforest',
  label: 'Everforest',
  family: 'editor',
  description: 'A soft forest after dark: moss green accent, orange headings, two small firs standing still on the left.',
  problems,
  args: {
    colors: theme,
    backdrop: { id: 'everforest', glass: { blur: 4, tint: '#13171a', opacity: 0.5 } },
    style: editorStyle(palette, { heading: '#e69875', edge: '#a7c080' }),
  },
  scene: {
    source: SCENE,
    poster: POSTER,
    alt: 'A flat, very dark field with two fir trees in green pixels on the left, small, faint and perfectly still',
  },
}
