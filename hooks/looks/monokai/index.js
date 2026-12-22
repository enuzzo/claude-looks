import { editorStyle } from '../editor.js'
import { palette, problems, theme } from './palette.js'
import { POSTER, SCENE } from './scene.js'

/** @type {import('../types').Look} */
export default {
  id: 'monokai',
  label: 'Monokai',
  family: 'editor',
  description: 'The classic warm black, darker than the original: cyan accent, green headings, the tildes of an empty vim buffer standing still on the left.',
  problems,
  args: {
    colors: theme,
    backdrop: { id: 'monokai', glass: { blur: 4, tint: '#131411', opacity: 0.5 } },
    style: editorStyle(palette, { heading: '#a6e22e', edge: '#e6db74' }),
  },
  scene: {
    source: SCENE,
    poster: POSTER,
    alt: 'A flat, very dark field with a column of tildes under a block cursor, like the empty lines of a text editor on the left, small, faint and perfectly still',
  },
}
