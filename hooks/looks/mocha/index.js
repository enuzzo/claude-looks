import { editorStyle } from '../editor.js'
import { palette, problems, theme } from './palette.js'
import { POSTER, SCENE } from './scene.js'

/** @type {import('../types').Look} */
export default {
  id: 'mocha',
  label: 'Mocha',
  family: 'editor',
  description: 'Catppuccin Mocha on its darkest crust: soft pink accent, mauve headings, a small pixel cup of coffee standing still on the left.',
  problems,
  args: {
    colors: theme,
    backdrop: { id: 'mocha', glass: { blur: 4, tint: '#11111b', opacity: 0.5 } },
    style: editorStyle(palette, { heading: '#cba6f7', edge: '#f5c2e7' }),
  },
  scene: {
    source: SCENE,
    poster: POSTER,
    alt: 'A flat, very dark field with a coffee cup in pixels with two wisps of steam on the left, small, faint and perfectly still',
  },
}
