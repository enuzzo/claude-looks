// acid, magenta and cobalt scene generator. Run: node tools/scenes/neon.mjs
// Three plain nights, one sign each, in the colours of netmilk.ch: a wave of lime halftone dots that
// rolls, a magenta neon ring set in type with a light running round it, blue pixels that rise from the
// corner and dissolve. The subject sits in the open field on the left (docs/DIRECTION.md, Layout), with a
// much fainter echo at the far right for the wave.
// Every redraw costs the whole scene, so nothing is smooth: all the groups of a scene step together on one
// beat, eight times a second, and every cycle and delay is a whole number of beats. A step moves a
// glyph by two units at most, so it reads as motion, not as jumps.
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('../..', import.meta.url))
const W = 1600, H = 1000
const f = n => +n.toFixed(1)
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v))
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t) }
const FONT = 'ui-monospace,Menlo,"SF Mono","DejaVu Sans Mono",Consolas,monospace'
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')

let seed = 1
const R = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296)

// keyframes through `n` points of a cycle: at(t) gives the CSS of the moment t, 0 to 1
const frames = (name, n, at) => `@keyframes ${name}{${Array.from({ length: n + 1 }, (_, i) => `${f(100 * i / n)}%{${at(i / n)}}`).join('')}}`

// cells { x, y, ch, fs, fill, a, g } → one <text> list per moving group, size, colour and opacity.
// move: { name, n (keyframes), secs, beat, groups }: group g runs g/groups of a cycle ahead, so motion travels.
function draw(cells, move) {
  const groups = Array.from({ length: move.groups }, () => new Map())
  for (const c of cells) {
    const key = `${c.fs}|${c.fill}|${c.a}`
    const m = groups[c.g]
    if (!m.has(key)) m.set(key, [])
    m.get(key).push(c)
  }
  const beats = move.secs / move.beat
  return groups.map((m, g) => `<g${move.name ? ` style="animation:${move.name} ${move.secs}s steps(${Math.round(beats / move.n)}) infinite -${+(Math.round(beats * g / move.groups) * move.beat).toFixed(3)}s"` : ''}>${[...m].map(([key, cs]) => {
    const [fs, fill, a] = key.split('|')
    return `<text font-size="${fs}" fill="${fill}" fill-opacity="${a}" x="${cs.map(c => f(c.x - 0.3 * c.fs)).join(' ')}" y="${cs.map(c => f(c.y + 0.35 * c.fs)).join(' ')}">${esc(cs.map(c => c.ch).join(''))}</text>`
  }).join('')}</g>`).join('')
}
const level = (v, n = 6) => +(Math.ceil(clamp(v) * n) / n).toFixed(2)

const glow = (id, cx, cy, r, hex, a) => `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="${r}"><stop offset="0" stop-color="${hex}" stop-opacity="${a}"/><stop offset=".5" stop-color="${hex}" stop-opacity="${f(a * 30) / 100}"/><stop offset="1" stop-color="${hex}" stop-opacity="0"/></radialGradient>`
const fill = id => `<rect x="-200" y="-400" width="${W + 400}" height="${H + 400}" fill="url(#${id})"/>`

// ── acid: a ribbon of dots on a grid, thick at its middle line, thinning out above and below. The swell
// runs along it: each pair of columns rises and brightens a little after the one before
function acid() {
  const cells = []
  const S = 15
  for (let r = 0; r < H / S; r++) for (let c = 0; c < W / S; c++) {
    const x = c * S + (r % 2) * S / 2, y = r * S
    const mid = 705 + 62 * Math.sin(x / 118 + 0.4) + 26 * Math.sin(x / 53)
    const wide = 62 + 26 * Math.sin(x / 160 + 1)
    const v = Math.exp(-(((y - mid) / wide) ** 2)) * Math.max(1 - smooth(330, 580, x), 0.4 * smooth(1190, 1420, x))
    if (v < 0.09) continue
    const g = 11 - Math.floor(x / 30) % 12
    cells.push({ x, y, ch: '●', fs: f(3 + Math.ceil(v * 6) * 2), fill: v > 0.72 ? '#dcff3d' : '#c6ed07', a: level(0.16 + v * 0.7), g })
  }
  return { ground: '#0b0812', cells, move: { name: 'swell', n: 8, secs: 8, beat: 0.125, groups: 12 }, css: frames('swell', 8, t => `transform:translateY(${f(-17 * Math.cos(2 * Math.PI * t))}px);opacity:${(0.72 + 0.28 * Math.cos(2 * Math.PI * t)).toFixed(2)}`), defs: glow('g1', 330, 720, 420, '#9fc400', 0.13) + glow('g2', 1500, 60, 620, '#5a2a90', 0.16), washes: ['g2', 'g1'] }
}

// ── magenta: a ring of slanted strokes, three deep, bright at its core, and its reflection on the floor.
// A light runs round the tube, and round the reflection with it: twelve arcs, each lit after the last
function magenta() {
  const cells = []
  const CX = 335, CY = 560
  const STROKES = ['-', '\\', '|', '/']
  const arc = t => 11 - Math.floor(((t / (2 * Math.PI)) % 1) * 12 + 1e-6) % 12
  // the tube: a close string of dots, a pink one under a near-white one
  for (const [fs, hex, a] of [[13, '#ff2fc0', 0.75], [7, '#ffe3f6', 1]]) {
    for (let i = 0; i < 150; i++) {
      const t = (i / 150) * 2 * Math.PI
      cells.push({ x: CX + 118 * Math.cos(t), y: CY + 118 * Math.sin(t), ch: '●', fs, fill: hex, a, g: arc(t) })
    }
  }
  for (const [k, dr] of [-17, -9, 9, 17].entries()) {
    const rad = 118 + dr, n = Math.round((2 * Math.PI * rad) / 8.5)
    for (let i = 0; i < n; i++) {
      const t = ((i + (k % 2) / 2) / n) * 2 * Math.PI
      const v = Math.exp(-((dr / 11) ** 2))
      // the stroke that lies along the ring here: the tangent, to the nearest of four
      const dir = ((Math.round((t + Math.PI / 2) / (Math.PI / 4)) % 4) + 4) % 4
      const x = CX + rad * Math.cos(t), y = CY + rad * Math.sin(t)
      cells.push({ x, y, ch: STROKES[dir], fs: 13, fill: '#ff2fc0', a: level(0.12 + v * 0.8), g: arc(t) })
      // the floor: the ring again, pressed flat and broken into dashes
      const fy = 800 + (y - CY) * 0.24
      if ((i + k) % 3 === 0) cells.push({ x: CX + (x - CX) * 1.12, y: Math.round(fy / 9) * 9, ch: '-', fs: 12, fill: '#ff2fc0', a: level(0.1 + 0.3 * v), g: arc(t) })
    }
  }
  return { ground: '#0c0611', cells, move: { name: 'run', n: 6, secs: 6, beat: 0.125, groups: 12 }, css: frames('run', 6, t => `opacity:${[1, 0.8, 0.5, 0.34, 0.34, 0.55, 1][Math.round(t * 6)]}`), defs: glow('g1', CX, CY, 330, '#ff00cb', 0.2) + glow('g2', CX, 805, 260, '#c8009f', 0.14) + glow('g3', 1500, 40, 640, '#3b2a90', 0.16), washes: ['g3', 'g1', 'g2'] }
}

// ── cobalt: square pixels, packed in the corner and thinning as they climb; a few are pink. Eight mixed
// crowds of them rise four cells and dissolve, one after another, so the corner always looks full
function cobalt() {
  seed = 20261222
  const cells = []
  const S = 21
  for (let r = -4; r < 46; r++) for (let c = 0; c < W / S; c++) {
    const x = c * S + S / 2, y = H - r * S - S / 2
    const v = 1 - Math.hypot(x / 610, (H - y) / 640)
    if (v <= 0 || R() > v * 1.5 + 0.04) continue
    const pink = R() < 0.045
    const n = clamp(v * 1.25 + (R() - 0.5) * 0.35, 0.08)
    cells.push({ x, y, ch: '■', fs: R() < 0.3 ? 12 : 21, fill: pink ? '#ff1da5' : n > 0.55 ? '#5d84df' : '#3c5fc0', a: level(pink ? 0.75 : 0.12 + n * 0.55), g: Math.floor(R() * 8) })
  }
  return { ground: '#070918', cells, move: { name: 'rise', n: 8, secs: 16, beat: 0.125, groups: 8 }, css: frames('rise', 8, t => `transform:translateY(${f(42 - 84 * t)}px);opacity:${[0, 0.7, 1, 1, 1, 1, 0.85, 0.5, 0][Math.round(t * 8)]}`), defs: glow('g1', 120, 1000, 700, '#2f55c8', 0.24) + glow('g2', 1480, 60, 620, '#5a2a90', 0.13), washes: ['g2', 'g1'] }
}

const doc = (s, body, poster) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMinYMax slice"${poster ? ' width="320" height="180"' : ''}>
<style>text{font-family:${FONT}}${poster ? '' : s.css + '@media (prefers-reduced-motion:reduce){*{animation:none!important}}'}</style>
<defs>${s.defs}</defs>
<rect x="-200" y="-400" width="${W + 400}" height="${H + 400}" fill="${s.ground}"/>${s.washes.map(fill).join('')}
${body}
</svg>`.replace(/\n/g, '')

for (const [id, make, note] of [
  ['acid', acid, 'a wave of lime halftone dots, low on the left'],
  ['magenta', magenta, 'a neon ring set in type and its reflection'],
  ['cobalt', cobalt, 'blue pixels dissolving out of the lower left corner'],
]) {
  const s = make()
  const svg = doc(s, draw(s.cells, s.move))
  // the poster: the brighter cells only, larger, in one group
  const top = [...s.cells].filter(c => c.x < 700).sort((a, b) => b.a * b.fs - a.a * a.fs).slice(0, 620)
  const poster = doc(s, draw(top.map(c => ({ ...c, x: Math.round(c.x), y: Math.round(c.y), fs: Math.round(c.fs * 1.2), a: level(c.a * 1.3, 3), g: 0 })), { groups: 1 }), true)
  console.log(`${id}: ${s.cells.length} glyphs, ${svg.length} characters, poster ${poster.length}`)
  if (poster.length >= 12000) throw new Error(`poster is ${poster.length} characters, over 12,000`)
  if (svg.length >= 131072) throw new Error(`scene is ${svg.length} characters, over 131,072`)
  writeFileSync(join(ROOT, `hooks/looks/${id}/scene.js`), `// Generated by tools/scenes/neon.mjs: ${note}.\nexport const SCENE = ${JSON.stringify(svg)}\nexport const POSTER = ${JSON.stringify(poster)}\n`)
}
