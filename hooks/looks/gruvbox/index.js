import { editorStyle } from '../editor.js'
import { palette, problems, theme } from './palette.js'
import { POSTER, SCENE } from './scene.js'

/** @type {import('../types').Look} */
export default {
  id: 'gruvbox',
  label: 'Gruvbox',
  family: 'editor',
  description: 'Retro and warm on near black: mustard accent, orange headings, a shell prompt in large pixels standing still on the left.',
  problems,
  args: {
    colors: theme,
    backdrop: { id: 'gruvbox', glass: { blur: 4, tint: '#121415', opacity: 0.5 } },
    style: editorStyle(palette, { heading: '#fe8019', edge: '#fabd2f' }),
  },
  scene: {
    source: SCENE,
    poster: POSTER,
    alt: 'A flat, very dark field with a shell prompt, an angle bracket and an underscore, in large mustard pixels on the left, small, faint and perfectly still',
  },
}
