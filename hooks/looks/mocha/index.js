import { editorStyle } from '../editor.js'
import { palette, problems, theme } from './palette.js'
import { POSTER } from './scene.js'

/** @type {import('../types').Look} */
export default {
  id: 'mocha',
  label: 'Mocha',
  family: 'editor',
  description: 'Catppuccin Mocha on its darkest crust: soft pink accent, mauve headings, a plain page behind.',
  problems,
  args: {
    colors: theme,
    style: editorStyle(palette, { heading: '#cba6f7', edge: '#f5c2e7' }),
  },
  poster: POSTER,
}
