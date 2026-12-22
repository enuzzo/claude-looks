import { editorStyle } from '../editor.js'
import { palette, problems, theme } from './palette.js'
import { POSTER, SCENE } from './scene.js'

/** @type {import('../types').Look} */
export default {
  id: 'tokyo',
  label: 'Tokyo',
  family: 'editor',
  description: 'Tokyo Night on its deepest ink: blue accent, cyan headings, a low skyline of lit windows standing still on the left.',
  problems,
  args: {
    colors: theme,
    backdrop: { id: 'tokyo', glass: { blur: 4, tint: '#0c0e14', opacity: 0.5 } },
    style: editorStyle(palette, { heading: '#7dcfff', edge: '#7aa2f7' }),
  },
  scene: {
    source: SCENE,
    poster: POSTER,
    alt: 'A flat, very dark field with a city skyline drawn only by its windows on the left, small, faint and perfectly still',
  },
}
