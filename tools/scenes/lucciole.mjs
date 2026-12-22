// lucciole scene generator. Run: node tools/scenes/lucciole.mjs
// A summer meadow at night. A great tree stands in the open field on the left, its crown a cluster of
// round boughs whose leaves are glyphs set on them in 3D, lit from the upper left; grass in rows that
// grow toward the viewer; fireflies that glow up in turn, each on its own prime cycle, drifting a
// little. Every few minutes a fox trots in from the left behind the tree and is lost in the dark grass
// before it reaches the conversation.
// Built to draw cheaply (docs/DIRECTION.md rule 9): no filter, soft light is gradients, and every motion
// steps on one shared beat of a fifth of a second (whole-second cycles and delays), so the scene is
// redrawn five times a second at most and not sixty.
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('../..', import.meta.url))
const W = 1600, H = 1000, GROUND = '#070d0a'
const f = n => +n.toFixed(1)
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v))
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const FONT = 'ui-monospace,Menlo,"SF Mono","DejaVu Sans Mono",Consolas,monospace'
let seed = 20261223
const R = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296)

// cells [x, y, glyph, size, colour, opacity] → one <text> per size, colour and opacity
function draw(cells) {
  const m = new Map()
  for (const c of cells) {
    const key = `${c[3]}|${c[4]}|${c[5]}`
    if (!m.has(key)) m.set(key, [])
    m.get(key).push(c)
  }
  return [...m].map(([key, cs]) => {
    const [fs, fill, a] = key.split('|')
    return `<text font-size="${fs}" fill="${fill}"${a === '1' ? '' : ` fill-opacity="${a}"`} x="${cs.map(c => f(c[0] - 0.3 * c[3])).join(' ')}" y="${cs.map(c => f(c[1] + 0.35 * c[3])).join(' ')}">${esc(cs.map(c => c[2]).join(''))}</text>`
  }).join('')
}

// ── the tree: boughs as spheres (x, y, z toward the viewer, radius), placed by hand
const TX = 335, FOOT = 868
const BOUGHS = [
  [335, 420, -20, 88], [262, 468, 0, 74], [410, 462, 0, 78], [215, 545, 10, 62], [330, 520, 45, 84],
  [455, 540, 10, 64], [272, 592, 40, 58], [395, 590, 42, 60],
]
const LEAF = '.:;+*o%&@'
const GREENS = ['#1f4a35', '#2c6a45', '#3f8a52', '#69ad5c', '#a9cf6b']
const boughs = BOUGHS.map(([bx, by, bz, r], b) => {
  const n = Math.round((r * r) / 34), cells = []
  for (let i = 0; i < n; i++) {
    // an even spread over the sphere's front half, a little ragged
    const nz = 1 - (i + 0.5) / n, a = i * 2.399963, s = Math.sqrt(1 - nz * nz)
    const nx = s * Math.cos(a), ny = s * Math.sin(a), q = r * (0.96 + 0.12 * R())
    const x = bx + nx * q, y = by + ny * q, z = bz + nz * q
    if (BOUGHS.some(([ox, oy, oz, or], o) => o !== b && Math.hypot(x - ox, y - oy, z - oz) < or * 0.97)) continue
    // moonlight from the upper left, and the fireflies' warmth from below
    const v = clamp(0.1 + 0.85 * Math.max(0, -0.55 * nx - 0.65 * ny + 0.45 * nz) + (R() - 0.5) * 0.14)
    const warm = ny > 0.45 && v < 0.35 && R() < 0.4
    const ch = LEAF[Math.min(LEAF.length - 1, Math.floor(v * LEAF.length))].replace('@', '%')
    cells.push([x, y, ch, z > 60 ? 13 : 11, warm ? '#8a7a2e' : GREENS[Math.min(4, Math.floor(v * 5))], warm ? 0.8 : 1])
  }
  return cells
})
const trunk = []
for (let y = 616; y <= FOOT; y += 11) {
  const t = (y - 616) / (FOOT - 616), mid = TX + 9 * Math.sin(t * 3.1), half = 13 + 5 * (1 - t) + 26 * t ** 7
  for (let x = -half; x <= half; x += 7) {
    const u = x / half
    const ch = Math.abs(u) > 0.82 ? (t > 0.86 ? (u < 0 ? '/' : '\\') : '|') : R() < 0.5 ? '|' : R() < 0.5 ? ':' : '!'
    trunk.push([mid + x, y, ch, 12, u < -0.35 ? '#8d7a55' : u < 0.3 ? '#5f5139' : '#3b3426', 1])
  }
}
// two limbs reaching up into the crown
for (const [x1, y1] of [[272, 606], [402, 604]]) for (let i = 0; i <= 12; i++) {
  const t = i / 12, x = TX + (x1 - TX) * t, y = 690 + (y1 - 690) * t
  for (const d of [-4, 3]) trunk.push([x + d, y, x1 < TX ? '\\' : '/', 12, d < 0 ? '#7a6a4a' : '#4a4030', 1])
}

// ── the meadow: rows of blades, larger and wider apart toward the viewer, dark under the conversation
const back = [], front = []
let row = 0
for (let y = 812; y < 1010; row++) {
  const t = (y - 812) / 190, fs = Math.round(9 + 11 * t)
  for (let x = -10 + (row % 2) * 5; x < W; x += fs * (0.85 + 0.5 * R())) {
    const open = Math.max(1 - clamp((x - 430) / 260), 0.75 * clamp((x - 1120) / 220))
    if (R() > 0.12 + 0.85 * open) continue
    const lit = Math.exp(-(((x - TX) / 210) ** 2)) // the pool of light under the tree
    const v = (0.3 + 0.7 * open) * (0.45 + 0.4 * lit + 0.25 * R())
    const cell = [x, y + (R() - 0.5) * 5, `'"|/\\,;`[Math.floor(R() * 7)], fs, lit > 0.45 && R() < 0.35 ? '#9a9a3c' : v > 0.6 ? '#3f8a52' : '#2c6a45', Math.ceil(clamp(v) * 5) / 5]
    ;(y < 850 ? back : front).push(cell)
  }
  y += fs * 0.95
}
const stars = Array.from({ length: 46 }, () => [R() * W, 20 + R() * 480, R() < 0.8 ? '.' : '+', 11, '#b9cfc0', R() < 0.6 ? 0.25 : 0.45]).filter(([x, y]) => (x < 520 || x > 1130) && !BOUGHS.some(b => Math.hypot(x - b[0], y - b[1]) < b[3] + 12))

// ── the fireflies, placed by hand: x, y, size, cycle (s, primes), when it glows in its cycle (0..1)
const FLIES = [
  [226, 700, 1, 11, 0.1], [287, 762, 1.2, 13, 0.55], [418, 716, 1.1, 17, 0.3], [466, 790, 1.3, 19, 0.8],
  [372, 842, 1.4, 23, 0.05], [212, 850, 1.2, 29, 0.42], [500, 668, 0.9, 13, 0.9], [262, 508, 0.8, 19, 0.65],
  [402, 474, 0.8, 23, 0.25], [330, 604, 0.9, 17, 0.72], [120, 780, 1.1, 17, 0.5], [70, 660, 0.9, 23, 0.15],
  [1186, 804, 1, 19, 0.35], [1262, 730, 0.9, 29, 0.6], [1420, 790, 1.2, 13, 0.2], [1510, 690, 1, 17, 0.85],
]
// a firefly's cycle: up in a little over a second, a held glow, down in about two, then dark
const beat = s => Math.max(1, Math.round(s * 5))
const glowKf = [...new Set(FLIES.map(x => x[3]))].map(p => {
  const at = s => +((s / p) * 100).toFixed(3)
  return `@keyframes g${p}{0%{opacity:.1;animation-timing-function:steps(${beat(1.4)})}${at(1.4)}%{opacity:1;animation-timing-function:steps(${beat(1.2)})}${at(2.6)}%{opacity:.85;animation-timing-function:steps(${beat(2.4)})}${at(5)}%,100%{opacity:.1}}`
}).join('')
const flies = FLIES.map(([x, y, s, p, ph], i) => `<g class="d" style="animation:d ${p * 2}s steps(${p}) infinite alternate -${i * 5}s"><g class="g" style="animation:g${p} ${p}s infinite -${Math.round(p * ph)}s" transform="translate(${x} ${y})"><circle r="${f(30 * s)}" fill="url(#fly)"/><text x="${f(-3.3 * s)}" y="${f(3.9 * s)}" font-size="${f(11 * s)}" fill="#fff3b0">●</text></g></g>`).join('')

// ── the fox: a small glyph silhouette, two poses of the legs, facing right
// o the white of the tail's tip, cheek and chest, # the coat, x the dark ears, nose and socks
const FOX = [
  '                            x   x    ',
  '                            ## ##    ',
  '                            ######   ',
  '                           ####x###  ',
  '                          ########oox',
  '            ##################ooo    ',
  '         #####################oo     ',
  '  ##### #####################oo      ',
  ' ##############################      ',
  'oo#########  ################        ',
  'ooo#####      ####     ####          ',
  ' oo##         ###       ###          ',
]
const LEGS = [[
  '             ###         ###         ',
  '            ##  #       ##  #        ',
  '           xx    x     xx    x       ',
], [
  '              ###        ###         ',
  '              # #        # #         ',
  '              x x        x x         ',
]]
const COAT = { o: '#ffe9c4', '#': '#d8803f', x: '#5a3a28' }
const place = rows => rows.flatMap(([line, r]) => [...line].flatMap((ch, c) => ch === ' ' ? [] : [[c * 3.2, r * 4.4, ch === 'o' ? '+' : '#', 6, COAT[ch], 1]]))
const fox = `<g class="fox" visibility="hidden"><g transform="translate(0 772)">${draw(place(FOX.map((l, r) => [l, r])))}<g class="l1">${draw(place(LEGS[0].map((l, r) => [l, r + 12])))}</g><g class="l2" opacity="0">${draw(place(LEGS[1].map((l, r) => [l, r + 12])))}</g></g></g>`

const DEFS = `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#060b10"/><stop offset=".55" stop-color="${GROUND}"/><stop offset="1" stop-color="#0a140c"/></linearGradient>
<radialGradient id="pool" gradientUnits="userSpaceOnUse" cx="${TX}" cy="800" r="330"><stop offset="0" stop-color="#c9a227" stop-opacity=".17"/><stop offset=".5" stop-color="#8f8a24" stop-opacity=".06"/><stop offset="1" stop-color="#6d7a22" stop-opacity="0"/></radialGradient>
<radialGradient id="moon" gradientUnits="userSpaceOnUse" cx="120" cy="300" r="560"><stop offset="0" stop-color="#4f8f86" stop-opacity=".13"/><stop offset="1" stop-color="#2f6a60" stop-opacity="0"/></radialGradient>
<radialGradient id="fly"><stop offset="0" stop-color="#ffe45e" stop-opacity=".75"/><stop offset=".3" stop-color="#ffd23a" stop-opacity=".26"/><stop offset="1" stop-color="#ffc21a" stop-opacity="0"/></radialGradient>`
const CYCLE = 211, TROT = 52 // the fox: once every 211 s, 52 s on the meadow
const q = t => +((t / CYCLE) * 100).toFixed(3)
const style = `<style>text{font-family:${FONT}}
.s{animation:s 20s steps(10) infinite alternate}@keyframes s{0%{transform:translateX(-2px)}100%{transform:translateX(3px)}}
${glowKf}
@keyframes d{0%{transform:translate(-9px,6px)}50%{transform:translate(8px,-7px)}100%{transform:translate(13px,5px)}}
.fox{animation:fox ${CYCLE}s infinite -${CYCLE - 67}s}@keyframes fox{0%{visibility:visible;transform:translateX(-130px);opacity:1;animation-timing-function:steps(${beat(TROT)})}${q(TROT * 0.8)}%{opacity:1;animation-timing-function:steps(${beat(TROT * 0.2)})}${q(TROT)}%{visibility:hidden;transform:translateX(500px);opacity:0}100%{visibility:hidden;transform:translateX(500px);opacity:0}}
.l1,.l2{animation:l 1.6s steps(1) infinite}.l2{animation-delay:-.8s}@keyframes l{0%{opacity:1}50%{opacity:0}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>`

const ground = `<rect x="-200" y="-400" width="${W + 400}" height="${H + 400}" fill="url(#sky)"/><rect width="${W}" height="${H}" fill="url(#moon)"/>`
const pool = `<rect width="${W}" height="${H}" fill="url(#pool)"/>`
const crown = boughs.map((c, i) => `<g class="s" style="animation-duration:${[20, 30, 40, 50][i % 4]}s;animation-delay:-${i * 4}s">${draw(c)}</g>`).join('')
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMinYMax slice">${style}<defs>${DEFS}</defs>${ground}${draw(stars)}${pool}${draw(back)}${fox}${draw(trunk)}${crown}${draw(front)}${flies}</svg>`.replace(/\n/g, '')

// the poster: every other leaf and blade, larger, the fireflies all lit
const thin = (cells, k) => cells.filter((_, i) => i % k === 0).map(c => [Math.round(c[0]), Math.round(c[1]), c[2], c[3] + 6, c[4], 1])
const poster = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMinYMax slice" width="320" height="180"><style>text{font-family:${FONT}}</style><defs>${DEFS}</defs>${ground}${pool}${draw(thin(trunk, 3))}${draw(thin(boughs.flat(), 3))}${draw(thin(front.filter(c => c[0] < 640), 4))}${FLIES.map(([x, y, s]) => `<circle cx="${x}" cy="${y}" r="${f(38 * s)}" fill="url(#fly)"/><circle cx="${x}" cy="${y}" r="6" fill="#fff3b0"/>`).join('')}</svg>`.replace(/\n/g, '')

const count = boughs.flat().length + trunk.length + back.length + front.length + stars.length
console.log(`lucciole: ${count} glyphs, ${svg.length} characters, poster ${poster.length}`)
if (poster.length >= 12000) throw new Error(`poster is ${poster.length} characters, over 12,000`)
if (svg.length >= 131072) throw new Error(`scene is ${svg.length} characters, over 131,072`)
writeFileSync(join(ROOT, 'hooks/looks/lucciole/scene.js'), `// Generated by tools/scenes/lucciole.mjs: a tree of glyphs in a night meadow, fireflies, a rare fox.\nexport const SCENE = ${JSON.stringify(svg)}\nexport const POSTER = ${JSON.stringify(poster)}\n`)
