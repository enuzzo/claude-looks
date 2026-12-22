import { editorStyle } from '../editor.js'
import { palette, problems, theme } from './palette.js'
import { POSTER, SCENE } from './scene.js'

/** @type {import('../types').Look} */
export default {
  id: 'nord',
  label: 'Nord',
  family: 'editor',
  description: 'Arctic blues on a polar night darker than the original: frost accent, sea-ice headings, three small peaks standing still on the left.',
  problems,
  args: {
    colors: theme,
    backdrop: { id: 'nord', glass: { blur: 4, tint: '#14171d', opacity: 0.5 } },
    style: editorStyle(palette, { heading: '#8fbcbb', edge: '#81a1c1' }),
  },
  scene: {
    source: SCENE,
    poster: POSTER,
    alt: 'A flat, very dark field with three mountain peaks in pale blue pixels on the left, small, faint and perfectly still',
  },
}
