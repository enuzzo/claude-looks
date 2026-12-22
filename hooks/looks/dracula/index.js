import { editorStyle } from '../editor.js'
import { palette, problems, theme } from './palette.js'
import { POSTER, SCENE } from './scene.js'

/** @type {import('../types').Look} */
export default {
  id: 'dracula',
  label: 'Dracula',
  family: 'editor',
  description: 'The famous violet night, darker than the original: purple accent, pink headings, a small crescent of dots standing still on the left.',
  problems,
  args: {
    colors: theme,
    backdrop: { id: 'dracula', glass: { blur: 4, tint: '#14151c', opacity: 0.5 } },
    style: editorStyle(palette, { heading: '#ff79c6', edge: '#bd93f9' }),
  },
  scene: {
    source: SCENE,
    poster: POSTER,
    alt: 'A flat, very dark field with a crescent moon made of purple dots on the left, small, faint and perfectly still',
  },
}
