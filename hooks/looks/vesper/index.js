import { editorStyle } from '../editor.js'
import { palette, problems, theme } from './palette.js'
import { POSTER, SCENE } from './scene.js'

/** @type {import('../types').Look} */
export default {
  id: 'vesper',
  label: 'Vesper',
  family: 'editor',
  description: 'Black, white and a little peach: the quietest of all, the evening star over a thin horizon standing still on the left.',
  problems,
  args: {
    colors: theme,
    backdrop: { id: 'vesper', glass: { blur: 4, tint: '#0c0c0c', opacity: 0.5 } },
    style: editorStyle(palette, { heading: '#ffc799', edge: '#a0a0a0' }),
  },
  scene: {
    source: SCENE,
    poster: POSTER,
    alt: 'A flat, very dark field with one bright star above a thin horizon line on the left, small, faint and perfectly still',
  },
}
