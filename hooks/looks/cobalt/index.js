import { problems, theme } from './palette.js'
import { POSTER, SCENE } from './scene.js'

/** @type {import('../types').Look} */
export default {
  id: 'cobalt',
  label: 'Cobalt',
  description: 'A blue-black night with an electric blue accent: pixels rising from the lower left corner and dissolving, a few of them pink.',
  problems,
  args: {
    colors: theme,
    backdrop: { id: 'cobalt', glass: { blur: 5, tint: '#070918', opacity: 0.42 } },
  },
  scene: {
    source: SCENE,
    poster: POSTER,
    alt: 'A blue-black field; from the lower left corner small blue square pixels rise and thin out into the dark, a few of them pink, slowly glimmering',
  },
}
