import { editorStyle } from '../editor.js'
import { palette, problems, theme } from './palette.js'
import { POSTER, SCENE } from './scene.js'

/** @type {import('../types').Look} */
export default {
  id: 'kanagawa',
  label: 'Kanagawa',
  family: 'editor',
  description: 'Sumi ink and old paper: wave blue accent, orange headings, a patch of seigaiha waves standing still on the left.',
  problems,
  args: {
    colors: theme,
    backdrop: { id: 'kanagawa', glass: { blur: 4, tint: '#111117', opacity: 0.5 } },
    style: editorStyle(palette, { heading: '#ffa066', edge: '#7e9cd8' }),
  },
  scene: {
    source: SCENE,
    poster: POSTER,
    alt: 'A flat, very dark field with a patch of overlapping wave arcs, the Japanese seigaiha pattern on the left, small, faint and perfectly still',
  },
}
