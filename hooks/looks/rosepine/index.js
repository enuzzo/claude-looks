import { editorStyle } from '../editor.js'
import { palette, problems, theme } from './palette.js'
import { POSTER, SCENE } from './scene.js'

/** @type {import('../types').Look} */
export default {
  id: 'rosepine',
  label: 'Rosé Pine',
  family: 'editor',
  description: 'Muted rose and pine after sunset: rose accent, iris headings, a single pixel rose standing still on the left.',
  problems,
  args: {
    colors: theme,
    backdrop: { id: 'rosepine', glass: { blur: 4, tint: '#121019', opacity: 0.5 } },
    style: editorStyle(palette, { heading: '#c4a7e7', edge: '#ebbcba' }),
  },
  scene: {
    source: SCENE,
    poster: POSTER,
    alt: 'A flat, very dark field with a single long-stemmed rose in pixels on the left, small, faint and perfectly still',
  },
}
