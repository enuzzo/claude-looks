import { codeType } from '../code-type.js'
import { problems, theme } from './palette.js'
import { POSTER, SCENE } from './scene.js'

/** @type {import('../types').Look} */
export default {
  id: 'lucciole',
  label: 'Lucciole',
  description: 'A summer meadow at night: a great tree of glyphs on the left, fireflies lighting up in turn around it, and now and then a fox crossing the grass.',
  problems,
  args: {
    colors: theme,
    backdrop: { id: 'lucciole', glass: { blur: 5, tint: '#070d0a', opacity: 0.42 } },
    style: codeType,
  },
  scene: {
    source: SCENE,
    poster: POSTER,
    alt: 'A dark meadow at night; on the left a large tree made of small characters, its leaves faintly lit, with yellow fireflies glowing up in turn around it and over the grass',
  },
}
