import { editorStyle } from '../editor.js'
import { palette, problems, theme } from './palette.js'
import { POSTER, SCENE } from './scene.js'

/** @type {import('../types').Look} */
export default {
  id: 'solarized',
  label: 'Solarized',
  family: 'editor',
  description: 'Deep teal, darker than the original: blue accent, cyan headings, a low sun of yellow lines standing still on the left.',
  problems,
  args: {
    colors: theme,
    backdrop: { id: 'solarized', glass: { blur: 4, tint: '#00141a', opacity: 0.5 } },
    style: editorStyle(palette, { heading: '#2aa198', edge: '#268bd2' }),
  },
  scene: {
    source: SCENE,
    poster: POSTER,
    alt: 'A flat, very dark field with a half sun of yellow lines setting on a horizon on the left, small, faint and perfectly still',
  },
}
