// Scenes for the looks made from code editors' themes (hooks/looks/editor.js lists what they share).
// Run: node tools/scenes/editor.mjs
// A flat ground and one small sign in the open field on the left (docs/DIRECTION.md, Layout), faint and
// perfectly still: nothing here moves, ever, so it costs nothing and never pulls the eye from the code.
// The poster adds a few lines of "code" in the theme's own colors.
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('../..', import.meta.url))
const W = 1600, H = 1000
const f = n => +n.toFixed(1)

let seed = 7
const R = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296)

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
  tokyo() {
    const marks = []
    // [left edge, windows across, storeys]
    for (const [x, n, floors] of [[262, 4, 13], [310, 3, 21], [348, 6, 10], [412, 4, 27], [460, 5, 16], [516, 3, 9]]) {
      for (let r = 0; r < floors; r++) for (let c = 0; c < n; c++) {
        const v = R()
        marks.push({ d: `M${x + c * 9} ${940 - r * 13}v6`, w: 4, fill: v > 0.93 ? '#e0af68' : v > 0.62 ? '#7aa2f7' : '#3b4261', a: 0.6 })
      }
    }
    return strokes(marks)
  },
  gruvbox: () => pixels([
    '##..........',
    '.##.........',
    '..##........',
    '...##.......',
    '..##........',
    '.##.........',
    '##....______',
  ], 318, 540, 16, { '#': ['#fabd2f', 0.42], _: ['#fe8019', 0.5] }),
  mocha: () => pixels([
    '....s....s......',
    '...s....s.......',
    '....s....s......',
    '.....s....s.....',
    '....s....s......',
    '................',
    '.cccccccccccc...',
    '.cbbbbbbbbbbccc.',
    '.cccccccccccc.c.',
    '.cccccccccccc.c.',
    '.ccccccccccccc..',
    '.cccccccccccc...',
    '..cccccccccc....',
    '...cccccccc.....',
    'pppppppppppppp..',
  ], 330, 540, 10, { s: ['#cba6f7', 0.32], c: ['#f5c2e7', 0.4], b: ['#fab387', 0.6], p: ['#9399b2', 0.4] }),
  nord() {
    const rows = [], w = 25, peaks = [[7, 10], [14, 14], [20, 7]]
    for (let r = 0; r < 14; r++) {
      rows.push(Array.from({ length: w }, (_, c) => {
        let ch = '.'
        for (const [x, h] of peaks) {
          const top = 14 - h, half = r - top
          if (half < 0 || Math.abs(c - x) > half) continue
          ch = half < 3 + ((c + x) % 2) ? 's' : c <= x ? 'l' : 'd'
        }
        return ch
      }).join(''))
    }
    return pixels(rows, 285, 640, 10, { s: ['#eceff4', 0.5], l: ['#81a1c1', 0.42], d: ['#5e81ac', 0.3] })
  },
  onedark: () => pixels([
    '...##......##...',
    '..##........##..',
    '..##........##..',
    '..##........##..',
    '..##........##..',
    '.##..........##.',
    '##.....vv.....##',
    '.##..........##.',
    '..##........##..',
    '..##........##..',
    '..##........##..',
    '..##........##..',
    '...##......##...',
  ], 320, 530, 11, { '#': ['#61afef', 0.42], v: ['#c678dd', 0.6] }),
  solarized() {
    const marks = []
    for (let r = 0; r < 11; r++) {
      const y = 9 * r + 4, half = Math.sqrt(100 ** 2 - y ** 2)
      marks.push({ d: `M${f(405 - half)} ${700 - y}h${f(half * 2)}`, w: f(6.5 - r * 0.42), fill: r > 7 ? '#cb4b16' : '#b58900', a: 0.55 })
    }
    for (const [i, half] of [128, 84, 46].entries()) marks.push({ d: `M${405 - half} ${716 + i * 13}h${half * 2}`, w: 2, fill: '#2aa198', a: 0.5 - i * 0.1 })
    return strokes(marks)
  },
  rosepine: () => pixels([
    '....rrrr....',
    '..rrdddrrr..',
    '.rrdrrrddrr.',
    '.rdrrddrrdr.',
    '.rdrdrrdrdr.',
    '.rrdrddrdrr.',
    '..rrdrrddr..',
    '...rrrrrr...',
    '..g..gg..g..',
    '...ggggg....',
    '.....g......',
    '.....g..gg..',
    '.....g.ggg..',
    '.....ggg....',
    '..gg.g......',
    '..gggg......',
    '....gg......',
    '.....g......',
    '.....g......',
    '.....g......',
  ], 350, 520, 10, { r: ['#ebbcba', 0.5], d: ['#eb6f92', 0.55], g: ['#31748f', 0.7] }),
  everforest() {
    const tree = h => { // rows of a fir: three skirts, then the trunk
      const rows = []
      for (let k = 0; k < 3; k++) for (let r = 0; r < h; r++) rows.push(1 + 2 * (r + k))
      const w = Math.max(...rows)
      return [...rows, 1, 1].map((n, i, all) => ' '.repeat((w - n) / 2) + (i >= all.length - 2 ? 't' : [...Array(n)].map((_, c) => (c < n / 2 ? 'l' : 'd')).join('')))
    }
    const inks = { l: ['#a7c080', 0.45], d: ['#83c092', 0.28], t: ['#e69875', 0.45] }
    return pixels(tree(5), 288, 690, 10, inks) + pixels(tree(4), 416, 730, 10, inks)
  },
  kanagawa() {
    const marks = [], S = 56
    for (let r = 0; r < 5; r++) for (let c = 0; c < 4 + (r & 1); c++) {
      const x = 322 + c * S - (r & 1) * S / 2, y = 600 + r * S / 4 * 1.6
      // each scale shows only what the next row leaves uncovered: a fan of arcs, narrower inside
      for (const [k, rad] of [26, 18, 10].entries()) {
        const a = (k === 0 ? 8 : k === 1 ? 20 : 0) * Math.PI / 180
        const dx = rad * Math.cos(a), dy = rad * Math.sin(a)
        marks.push({ d: `M${f(x - dx)} ${f(y - dy)}A${rad} ${rad} 0 0 1 ${f(x + dx)} ${f(y - dy)}`, w: 2.4, fill: k === 1 ? '#7fb4ca' : '#7e9cd8', a: [0.55, 0.42, 0.34][k] })
      }
    }
    return strokes(marks, 'round')
  },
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
  ayu: () => pixels([
    '........bb..........',
    '......aaaaaaa......a',
    '....aaaaaaaaaaa...aa',
    '..aaaasaaasaaaaaaaa.',
    '.aeaaaasaaasaaaaaa..',
    'aaaaaasaaasaaaaaaa..',
    '.aaaaaaaaaaaaaaaaaa.',
    '...aaaaaaaaaaa....aa',
    '......aaaaa........a',
    '........bb..........',
  ], 305, 610, 10, { a: ['#ffb454', 0.42], s: ['#ff8f40', 0.6], b: ['#ff8f40', 0.42], e: ['#0a0d13', 1] }),
  poimandres() {
    const stars = [[318, 520, 6], [372, 556, 5], [420, 540, 7], [470, 590, 5], [446, 660, 8], [382, 690, 5], [352, 760, 6]]
    const line = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [5, 1]]
    return strokes(line.map(([a, b]) => ({ d: `M${stars[a][0]} ${stars[a][1]}L${stars[b][0]} ${stars[b][1]}`, w: 1.2, fill: '#91b4d5', a: 0.35 })))
      + strokes(stars.map(([x, y, w], i) => dot(x, y, w, i === 4 ? '#5de4c7' : '#add7ff', 0.8)), 'round')
  },
  vesper: () => strokes([{ d: 'M280 760h250', w: 1.4, fill: '#a0a0a0', a: 0.45 }, { d: 'M392 520v26M379 533h26', w: 1.4, fill: '#ffc799', a: 0.55 }], 'round')
    + strokes([dot(392, 533, 7, '#ffc799', 0.95)], 'round'),
}
// what the poster frames of each sign (x, y), 240 × 270 units
const AT = {
  dracula: [285, 425], monokai: [205, 335], tokyo: [280, 690], gruvbox: [294, 460], mocha: [285, 480], nord: [290, 575], onedark: [288, 465],
  solarized: [285, 535], rosepine: [290, 485], everforest: [283, 640], kanagawa: [300, 510], nightowl: [285, 500], ayu: [285, 525], poimandres: [275, 505], vesper: [285, 510],
}
// the poster's words: green, blue, purple, yellow and red or orange of each theme
const INK = {
  dracula: ['#ff79c6', '#50fa7b', '#8be9fd', '#f1fa8c', '#bd93f9'], monokai: ['#f92672', '#a6e22e', '#66d9ef', '#e6db74', '#ae81ff'],
  tokyo: ['#bb9af7', '#7aa2f7', '#7dcfff', '#9ece6a', '#ff9e64'], gruvbox: ['#fb4934', '#b8bb26', '#fabd2f', '#83a598', '#fe8019'],
  mocha: ['#cba6f7', '#89b4fa', '#a6e3a1', '#fab387', '#f5c2e7'], nord: ['#81a1c1', '#88c0d0', '#8fbcbb', '#a3be8c', '#b48ead'],
  onedark: ['#c678dd', '#61afef', '#e06c75', '#98c379', '#d19a66'], solarized: ['#859900', '#268bd2', '#b58900', '#2aa198', '#cb4b16'],
  rosepine: ['#31748f', '#ebbcba', '#9ccfd8', '#f6c177', '#c4a7e7'], everforest: ['#e67e80', '#a7c080', '#7fbbb3', '#dbbc7f', '#d699b6'],
  kanagawa: ['#957fb8', '#7e9cd8', '#7fb4ca', '#98bb6c', '#ffa066'], nightowl: ['#c792ea', '#82aaff', '#7fdbca', '#ecc48d', '#f78c6c'],
  ayu: ['#ff8f40', '#ffb454', '#39bae6', '#aad94c', '#d2a6ff'], poimandres: ['#91b4d5', '#add7ff', '#5de4c7', '#fffac2', '#d0679d'],
  vesper: ['#a0a0a0', '#ffc799', '#ffffff', '#99ffe4', '#ff8080'],
}
// indent, then the words' widths and colours
const CODE = [[0, [22, 0], [44, 1]], [12, [30, 2], [14, 4], [38, 3]], [12, [18, 0], [52, 2]], [24, [40, 3], [20, 4]], [12, [26, 1], [30, 2]], [0, [16, 0]]]

for (const [id, sign] of Object.entries(signs)) {
  const { palette } = await import(`../../hooks/looks/${id}/palette.js`)
  const ground = palette.surfaces[0]
  const art = sign()
  const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMinYMax slice"><rect x="-200" y="-400" width="${W + 400}" height="${H + 400}" fill="${ground}"/>${art}</svg>`
  const code = CODE.map(([indent, ...words], r) => {
    let x = 142 + indent
    return words.map(([w, c]) => { const b = `<rect x="${x}" y="${34 + r * 17}" width="${w}" height="6" rx="3" fill="${INK[id][c]}"/>`; x += w + 7; return b }).join('')
  }).join('')
  const POSTER = `<svg viewBox="0 0 320 180" width="320" height="180"><rect width="320" height="180" fill="${ground}"/>`
    + `<svg x="14" y="26" width="112" height="126" viewBox="${AT[id][0]} ${AT[id][1]} 240 270" preserveAspectRatio="xMidYMid meet">${art}</svg>${code}</svg>`
  writeFileSync(join(ROOT, 'hooks/looks', id, 'scene.js'),
    `// Generated by tools/scenes/editor.mjs: edit that, not this file.\nexport const SCENE = ${JSON.stringify(SCENE)}\nexport const POSTER = ${JSON.stringify(POSTER)}\n`)
  console.log(id, SCENE.length, POSTER.length)
}
