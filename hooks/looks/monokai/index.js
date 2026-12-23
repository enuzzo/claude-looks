import { editorStyle } from '../editor.js'
import { palette, problems, theme } from './palette.js'
import { POSTER, SCENE } from './scene.js'

/** @type {import('../types').Look} */
export default {
  id: 'monokai',
  label: 'Monokai',
  family: 'editor',
  description: 'The classic colors on petrol blue, almost black: cyan accent, green headings, the tildes of an empty vim buffer standing still on the left.',
  problems,
  args: {
    colors: theme,
    backdrop: { id: 'monokai', glass: { blur: 4, tint: '#040e15', opacity: 0.5 } },
    style: editorStyle(palette, { heading: '#a6e22e', edge: '#66d9ef' }),
  },
  scene: {
    source: SCENE,
    poster: POSTER,
    alt: 'A flat, very dark field with a column of tildes under a block cursor, like the empty lines of a text editor on the left, small, faint and perfectly still',
  },
}
