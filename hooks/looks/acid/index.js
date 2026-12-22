import { problems, theme } from './palette.js'
import { POSTER, SCENE } from './scene.js'

/** @type {import('../types').Look} */
export default {
  id: 'acid',
  label: 'Acid',
  description: 'A quiet night with an acid lime accent: one wave of halftone dots glowing low on the left, breathing slowly.',
  problems,
  args: {
    colors: theme,
    backdrop: { id: 'acid', glass: { blur: 5, tint: '#0b0812', opacity: 0.42 } },
  },
  scene: {
    source: SCENE,
    poster: POSTER,
    alt: 'A near-black violet field; low on the left a wave of small lime dots glows and slowly brightens and dims',
  },
}
