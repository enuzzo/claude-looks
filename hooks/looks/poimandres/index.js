import { editorStyle } from '../editor.js'
import { palette, problems, theme } from './palette.js'
import { POSTER, SCENE } from './scene.js'

/** @type {import('../types').Look} */
export default {
  id: 'poimandres',
  label: 'Poimandres',
  family: 'editor',
  description: 'Storm-blue and minimal, darker than the original: pale sky accent, mint headings, a small constellation standing still on the left.',
  problems,
  args: {
    colors: theme,
    backdrop: { id: 'poimandres', glass: { blur: 4, tint: '#0f1117', opacity: 0.5 } },
    style: editorStyle(palette, { heading: '#5de4c7', edge: '#add7ff' }),
  },
  scene: {
    source: SCENE,
    poster: POSTER,
    alt: 'A flat, very dark field with a small constellation of seven stars joined by thin lines on the left, small, faint and perfectly still',
  },
}
