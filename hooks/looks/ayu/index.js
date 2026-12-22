import { editorStyle } from '../editor.js'
import { palette, problems, theme } from './palette.js'
import { POSTER, SCENE } from './scene.js'

/** @type {import('../types').Look} */
export default {
  id: 'ayu',
  label: 'Ayu',
  family: 'editor',
  description: 'Clean and almost black: amber accent, sky headings, one small sweetfish, the ayu, holding still on the left.',
  problems,
  args: {
    colors: theme,
    backdrop: { id: 'ayu', glass: { blur: 4, tint: '#0a0d13', opacity: 0.5 } },
    style: editorStyle(palette, { heading: '#59c2ff', edge: '#ffb454' }),
  },
  scene: {
    source: SCENE,
    poster: POSTER,
    alt: 'A flat, very dark field with one small fish in amber pixels on the left, small, faint and perfectly still',
  },
}
