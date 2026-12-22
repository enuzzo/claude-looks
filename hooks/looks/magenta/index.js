import { codeType } from '../code-type.js'
import { problems, theme } from './palette.js'
import { POSTER, SCENE } from './scene.js'

/** @type {import('../types').Look} */
export default {
  id: 'magenta',
  label: 'Magenta',
  description: 'A plum-black night with a hot magenta accent: one neon ring made of type on the left, its glow lying on a dark floor.',
  problems,
  args: {
    colors: theme,
    backdrop: { id: 'magenta', glass: { blur: 5, tint: '#0c0611', opacity: 0.42 } },
    style: codeType,
  },
  scene: {
    source: SCENE,
    poster: POSTER,
    alt: 'A plum-black field; on the left a neon ring drawn in small slanted characters glows magenta over its own faint reflection, a brighter light running slowly round it',
  },
}
