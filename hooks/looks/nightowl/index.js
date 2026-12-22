import { editorStyle } from '../editor.js'
import { palette, problems, theme } from './palette.js'
import { POSTER, SCENE } from './scene.js'

/** @type {import('../types').Look} */
export default {
  id: 'nightowl',
  label: 'Night Owl',
  family: 'editor',
  description: 'For those who code late, on a deeper navy: periwinkle accent, sea green headings, a small pixel owl awake and still on the left.',
  problems,
  args: {
    colors: theme,
    backdrop: { id: 'nightowl', glass: { blur: 4, tint: '#010e1a', opacity: 0.5 } },
    style: editorStyle(palette, { heading: '#7fdbca', edge: '#82aaff' }),
  },
  scene: {
    source: SCENE,
    poster: POSTER,
    alt: 'A flat, very dark field with a small owl in blue pixels with two yellow eyes on the left, small, faint and perfectly still',
  },
}
