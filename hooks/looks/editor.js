// What the looks made from famous editor themes share: their colors kept as published, and the
// conversation set like a terminal. Each look's own folder gives its palette and, for the few that have
// one, its still scene.
import { makeColors } from '../make-colors.js'

/** @param {string} hex */
const light = hex => {
  const n = parseInt(hex.slice(1), 16)
  const [r, g, b] = [n >> 16, (n >> 8) & 255, n & 255].map(v => {
    const c = v / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * (r ?? 0) + 0.7152 * (g ?? 0) + 0.0722 * (b ?? 0)
}
/** @param {string} a @param {string} b */
export const contrast = (a, b) => {
  const [hi = 0, lo = 0] = [light(a), light(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

/** A color a seventh of the way to white. @param {string} hex */
const lighter = hex => '#' + [1, 3, 5].map(i => {
  const v = parseInt(hex.slice(i, i + 2), 16)
  return Math.round(v + (255 - v) / 7).toString(16).padStart(2, '0')
}).join('')

/**
 * @typedef {'accent' | 'danger' | 'success' | 'warning' | 'pro'} Role
 * @typedef {{
 *   label: string, codeTheme: string, roles: Record<Role, string>, merged: string,
 *   surfaces: readonly [string, string, string, string], text: readonly [string, string, string],
 *   words: string, tints?: Partial<Record<Role, string>>,
 * }} EditorPalette `tints`: the color a role's backgrounds are mixed from, where its own would turn brown in the dark
 */

/** @param {EditorPalette} p */
export function editorColors(p) {
  const { theme, problems } = makeColors({
    label: p.label,
    only: 'dark',
    roles: { ...p.roles, ...p.tints },
    codeTheme: { dark: p.codeTheme },
    dark: {
      gray: {
        anchors: {
          'surface-0': p.surfaces[0],
          'surface-1': p.surfaces[1],
          'surface-2': p.surfaces[2],
          'surface-3': p.surfaces[3],
          'text-primary': p.text[0],
          'text-secondary': p.text[1],
          'text-muted': p.text[2],
        },
      },
      git: { added: p.roles.success, removed: p.roles.danger, modified: p.roles.warning, merged: p.merged },
    },
  })
  const dark = /** @type {{ inputs: { dark: Record<string, string> } }} */ (/** @type {unknown} */ (theme)).inputs.dark
  // makeColors keeps a role's hue and sets its lightness: where the published color reads on every
  // surface, the step its text is drawn from goes back to that very color.
  for (const [role, hex] of Object.entries(p.roles)) {
    if (contrast(hex, p.surfaces[3]) >= 4.5) {
      dark[`role-${role}-${role === 'success' ? 400 : 300}`] = hex
    }
  }
  dark['role-accent-fill'] = p.roles.accent
  dark['role-accent-fill-hover'] = lighter(p.roles.accent)
  dark['role-accent-on'] = '#000000'
  dark['bg-user-message'] = p.surfaces[3]
  dark['text-user-message'] = p.words
  return { theme, problems }
}

/**
 * The conversation's rows, all in the app's code type, the one the person can choose in Settings (Code
 * font): headings in one of the theme's colors, the person's messages in a squared box with a thin edge,
 * tool calls on a plain plate. Headings and the person's messages are in italics, which the code fonts
 * with a cursive italic draw as handwriting.
 * @param {EditorPalette} p @param {{ heading: string, edge: string }} own
 * @returns {import('claude-code').ThemeSetArgs['style']}
 */
export const editorStyle = (p, own) => ({
  Text: { fontFamily: ['code'] },
  // the theme's own text color, on a plate of the ground's color: it shows no edge, and the app can tell
  // what the words sit on
  AssistantMessage: {
    color: /** @type {`#${string}`} */ (p.words),
    backgroundColor: /** @type {`#${string}`} */ (p.surfaces[0]),
  },
  Heading: { color: /** @type {`#${string}`} */ (own.heading), fontFamily: ['code'], italic: true },
  UserMessage: {
    backgroundColor: 'bg-user-message',
    color: 'text-user-message',
    fontFamily: ['code'],
    italic: true,
    radius: 4,
    borderColor: /** @type {`#${string}`} */ (`${own.edge}59`),
    borderWidth: 1,
    paddingX: 12,
    paddingY: 8,
  },
  ToolUse: {
    color: /** @type {`#${string}`} */ (p.text[1]),
    fontFamily: ['code'],
    backgroundColor: /** @type {`#${string}`} */ (p.surfaces[1]),
    radius: 4,
    paddingX: 8,
  },
})
