// Scenes and posters for the looks made from code editors' themes (hooks/looks/editor.js lists what they
// share). Run: node tools/scenes/editor.mjs
// Most of them are a plain page, with a poster for the lists alone. Three keep one small sign in the open
// field on the left (docs/DIRECTION.md, Layout), faint and perfectly still: nothing here moves, ever, so it
// costs nothing and never pulls the eye from the code. The poster adds a few lines of "code" in the theme's
// own colors.
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('../..', import.meta.url))
const W = 1600, H = 1000
const f = n => +n.toFixed(1)

// strokes { d, w, fill, a } → one path per colour, opacity and width
function strokes(list, cap = 'butt') {
  const by = new Map()
  for (const s of list) {
    const key = `${s.fill}|${s.a}|${f(s.w)}`
    by.set(key, (by.get(key) ?? '') + s.d)
  }
  return [...by].map(([key, d]) => {
    const [stroke, a, w] = key.split('|')
    return `<path fill="none" stroke="${stroke}" stroke-opacity="${a}" stroke-width="${w}"${cap === 'butt' ? '' : ` stroke-linecap="${cap}"`} d="${d}"/>`
  }).join('')
}
// rows of text, one letter a cell, to square pixels with a hairline between them; inks: letter → [colour, opacity]
const pixels = (rows, x, y, s, inks) => strokes(rows.flatMap((row, r) => [...row].flatMap((ch, c) =>
  inks[ch] ? [{ d: `M${f(x + c * s)} ${f(y + (r + 0.42) * s)}h${f(s * 0.84)}`, w: s * 0.84, fill: inks[ch][0], a: inks[ch][1] }] : [])))
const dot = (x, y, w, fill, a) => ({ d: `M${f(x)} ${f(y)}h0`, w, fill, a })

const signs = {
  dracula() {
    const marks = [], S = 11
    for (let j = -9; j <= 9; j++) for (let i = -9; i <= 9; i++) {
      const x = i * S + (j & 1) * S / 2, y = j * S
      const inside = 92 - Math.hypot(x, y), bite = Math.hypot(x - 46, y + 26) - 82
      if (inside < 0 || bite < 0) continue
      const v = Math.min(1, Math.min(inside, bite) / 30)
      marks.push(dot(405 + x, 560 + y, 3 + Math.round(v * 4), '#bd93f9', [0.3, 0.42, 0.55][Math.round(v * 2)]))
    }
    return strokes(marks, 'round')
  },
  monokai: () => strokes([{ d: 'M300 356h13', w: 25, fill: '#e6db74', a: 0.55 }])
    + strokes(Array.from({ length: 14 }, (_, r) => ({ d: `M300 ${396 + r * 36}q4.5 -8 9 -3t9 -3`, w: 2.2, fill: '#75715e', a: 0.75 })), 'round'),
  nightowl: () => pixels([
    '.b..........b.',
    '.bb........bb.',
    '.bbbbbbbbbbbb.',
    '.bwwwbbbbwwwb.',
    'bbwywbbbbwywbb',
    'bbwwwboobwwwbb',
    'bbbbbboobbbbbb',
    'bbbbppppppbbbb',
    'bbbppbppbppbbb',
    'bbbppppppppbbb',
    '.bbppbppbppbb.',
    '..bbppppppbb..',
    '...bbbbbbbb...',
    '...oo....oo...',
    'tttttttttttttt',
  ], 335, 560, 10, { b: ['#82aaff', 0.36], w: ['#d6deeb', 0.5], y: ['#ffcb8b', 0.95], o: ['#ffcb8b', 0.6], p: ['#c792ea', 0.36], t: ['#5f7e97', 0.5] }),
}
// what the poster frames of each sign (x, y), 240 × 270 units
const AT = { dracula: [285, 425], monokai: [205, 335], nightowl: [285, 500] }
// the poster's words: green, blue, purple, yellow and red or orange of each theme
const INK = {
  dracula: ['#ff79c6', '#50fa7b', '#8be9fd', '#f1fa8c', '#bd93f9'], monokai: ['#f92672', '#a6e22e', '#66d9ef', '#e6db74', '#ae81ff'],
  tokyo: ['#bb9af7', '#7aa2f7', '#7dcfff', '#9ece6a', '#ff9e64'], gruvbox: ['#fb4934', '#b8bb26', '#fabd2f', '#83a598', '#fe8019'],
  mocha: ['#cba6f7', '#89b4fa', '#a6e3a1', '#fab387', '#f5c2e7'],
  onedark: ['#c678dd', '#61afef', '#e06c75', '#98c379', '#d19a66'], solarized: ['#859900', '#268bd2', '#b58900', '#2aa198', '#cb4b16'],
  rosepine: ['#31748f', '#ebbcba', '#9ccfd8', '#f6c177', '#c4a7e7'],
  kanagawa: ['#957fb8', '#7e9cd8', '#7fb4ca', '#98bb6c', '#ffa066'], nightowl: ['#c792ea', '#82aaff', '#7fdbca', '#ecc48d', '#f78c6c'],
  ayu: ['#ff8f40', '#ffb454', '#39bae6', '#aad94c', '#d2a6ff'], poimandres: ['#91b4d5', '#add7ff', '#5de4c7', '#fffac2', '#d0679d'],
}
// indent, then the words' widths and colours
const CODE = [[0, [22, 0], [44, 1]], [12, [30, 2], [14, 4], [38, 3]], [12, [18, 0], [52, 2]], [24, [40, 3], [20, 4]], [12, [26, 1], [30, 2]], [0, [16, 0]]]

const words = (id, x0, y0, k) => CODE.map(([indent, ...row], r) => {
  let x = x0 + indent * k
  return row.map(([w, c]) => { const b = `<rect x="${f(x)}" y="${f(y0 + r * 17 * k)}" width="${f(w * k)}" height="${f(6 * k)}" rx="${f(3 * k)}" fill="${INK[id][c]}"/>`; x += (w + 7) * k; return b }).join('')
}).join('')

for (const id of Object.keys(INK)) {
  const { palette } = await import(`../../hooks/looks/${id}/palette.js`)
  const ground = palette.surfaces[0]
  const art = signs[id]?.()
  // with no sign the page stays plain: there is no scene to write, and the poster's code fills the card
  const scene = art && `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMinYMax slice"><rect x="-200" y="-400" width="${W + 400}" height="${H + 400}" fill="${ground}"/>${art}</svg>`
  const poster = `<svg viewBox="0 0 320 180" width="320" height="180"><rect width="320" height="180" fill="${ground}"/>`
    + (art ? `<svg x="14" y="26" width="112" height="126" viewBox="${AT[id][0]} ${AT[id][1]} 240 270" preserveAspectRatio="xMidYMid meet">${art}</svg>${words(id, 142, 34, 1)}` : words(id, 26, 24, 1.45)) + '</svg>'
  writeFileSync(join(ROOT, 'hooks/looks', id, 'scene.js'),
    `// Generated by tools/scenes/editor.mjs: edit that, not this file.\n${scene ? `export const SCENE = ${JSON.stringify(scene)}\n` : ''}export const POSTER = ${JSON.stringify(poster)}\n`)
  console.log(id, scene?.length ?? 'no scene', poster.length)
}
