import { expect, test, type TestBody } from 'claude-code/testing'

import { LOOKS } from '../hooks/looks/index.js'

const START = { cwd: '/', surface: 'desktop', isInteractive: true } as const

// What the engine stamps on every /look typed at the prompt.
const look = (args: string) => ({
  command: 'look',
  args,
  origin: { kind: 'composer' },
  presentation: { isFullscreen: false, columns: 80 },
}) as const

function engine(on: Parameters<TestBody>[1], stored: unknown) {
  const store = new Map<string, unknown>(stored === undefined ? [] : [['look', stored]])
  on('command.register', () => ({ value: { command: 'look' } }))
  on('store.get', (_, e) => ({ value: store.get(e.key) }))
  on('store.set', (_, e) => {
    store.set(e.key, e.value)
    return { value: undefined }
  })
  on('session.start', (_, e) => ({ cwd: e.cwd }))

  return { store }
}

test('a new session starts on synthwave', async ($, on) => {
  const seen = engine(on, undefined)

  on('command.run', () => ({ text: 'engine' }))
  await $.session.start(START)
  expect(seen.store.has('look')).toBe(false)
  expect((await $.command.run(look(''))).text).toMatch(/▸ synthwave/)
})

test('a look stored under its old name is found and stored again under the new one', async ($, on) => {
  const seen = engine(on, 'koi-script')

  on('command.run', () => ({ text: 'engine' }))
  await $.session.start(START)
  expect(seen.store.get('look')).toBe('koi')
  expect((await $.command.run(look(''))).text).toMatch(/▸ koi/)
})

test('a session after /look off stays off', async ($, on) => {
  const seen = engine(on, 'off')

  on('command.run', () => ({ text: 'engine' }))
  await $.session.start(START)
  expect((await $.command.run(look(''))).text).toMatch(/▸ off/)
})

test('/look lists, refuses an unknown name and switches (off needs the real theme noun)', async ($, on) => {
  const seen = engine(on, undefined)

  on('command.run', () => ({ text: 'engine' }))
  await $.session.start(START)

  const list = await $.command.run(look(''))
  expect(list.text).toMatch(/▸ synthwave/)

  const unknown = await $.command.run(look('nope'))
  expect(unknown.text).toMatch(/No look named/)

  await seen.store.set('look', 'off')
  const back = await $.command.run(look('Synthwave-Sunset'))
  expect(back.text).toMatch(/Synthwave/)
  expect(seen.store.get('look')).toBe('synthwave')
})

const OUTPUT = (args: string, surface: 'desktop' | 'terminal') => ({
  plugin: 'looks',
  component: 'CommandOutput',
  requestId: 'look-row',
  surface,
  props: { command: 'look', args, text: '', isErrored: false },
}) as const

test('/look draws a button per look, and pressing one wears it', async ($, on) => {
  const seen = engine(on, undefined)

  on('command.run', () => ({ text: 'engine' }))
  await $.session.start(START)

  const ui = await $.ui.mount(OUTPUT('', 'terminal'))
  expect((await ui.findAll({ type: 'Button' })).length).toBeGreaterThan(2)
  await ui.press({ key: 'off' })
  expect(seen.store.get('look')).toBe('off')
  await ui.unmount()
})

test('/look draws a small picture beside each look on the apps, and the button still wears it', async ($, on) => {
  const seen = engine(on, undefined)

  on('command.run', () => ({ text: 'engine' }))
  await $.session.start(START)

  const ui = await $.ui.mount(OUTPUT('', 'desktop'))
  const pictures = await ui.findAll({ type: 'Svg' })
  const buttons = await ui.findAll({ type: 'Button' })
  // one button more than pictures: off has none
  expect(pictures.length).toBe(buttons.length - 1)
  // one from each part of the list, and one with a plain page
  for (const id of ['acid', 'dracula', 'tokyo']) {
    await ui.press({ key: id })
    expect(seen.store.get('look')).toBe(id)
  }
  await ui.unmount()
})

test('/looks is another name for /look, given up when a command already holds it', async ($, on) => {
  const seen: unknown[] = []
  on('store.get', () => ({ value: undefined }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('command.register', (_, e) => {
    const { aliases } = e as unknown as { aliases?: readonly string[] }
    seen.push(aliases)
    return aliases === undefined ? { value: { command: 'look' } } : { deny: 'looks is taken' }
  })

  await $.session.start(START)
  expect(seen).toEqual([['looks'], undefined])
})

test('/look preview draws a picture of each look on the apps', async ($, on) => {
  engine(on, undefined)

  on('command.run', () => ({ text: 'engine' }))
  await $.session.start(START)

  const ui = await $.ui.mount(OUTPUT('preview', 'desktop'))
  const pictures = await ui.findAll({ type: 'Svg' })
  expect(pictures.length).toBeGreaterThan(0)
  await ui.unmount()
})

// The attributes $.theme.set takes (ThemeSetArgs, ThemeBackdrop): it refuses any other by name,
// so a renamed one must fail here, not in the app. Builds have named the backdrop `scene`, then
// `id`, then (2.1.325) `scene` again; the plugin sends `id` and falls back to `scene`.
const THEME_KEYS = ['backdrop', 'colors', 'style']
const BACKDROP_KEYS = ['id', 'scene', 'glass', 'colorScheme']

test('every look sets a theme this build takes', async ($, on) => {
  engine(on, undefined)
  on('theme.set', (_, e) => {
    const attributes = e as unknown as Record<string, unknown>
    const unknown = [
      ...Object.keys(attributes).filter(key => !THEME_KEYS.includes(key)),
      ...Object.keys((attributes.backdrop ?? {}) as object).filter(key => !BACKDROP_KEYS.includes(key)).map(key => `backdrop.${key}`),
    ]
    return unknown.length > 0 ? { deny: `unknown attribute ${unknown.join(', ')}` } : { value: { isDrawn: true, requestId: 'backdrop' } }
  })

  on('command.run', () => ({ text: 'engine' }))
  await $.session.start(START)

  const list = (await $.command.run(look(''))).text ?? ''
  const names = [...list.matchAll(/^[ ▸] ([a-z0-9-]+) —/gm)].map(m => m[1] ?? '').filter(id => id !== '' && id !== 'off')
  expect(names.length).toBeGreaterThan(2)

  for (const id of names) {
    expect((await $.command.run(look(id))).text).toMatch(/^Now wearing/)
  }
})

// The app's editor pane takes its code theme's own ground, so these are the grounds of the two in use.
const CODE_GROUNDS: Record<string, string> = { 'github-dark-high-contrast': '#0a0c10', 'vitesse-dark': '#121212' }

test('every look colors code on a ground darker than its chat', () => {
  const light = (hex: string) => {
    const [r = 0, g = 0, b = 0] = [1, 3, 5].map(i => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
    })
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
  }
  for (const one of LOOKS) {
    for (const args of [one.args, ...(one.day === undefined ? [] : [one.day.args])]) {
      const ground = CODE_GROUNDS[args.colors?.codeTheme?.dark ?? '']
      const chat = args.colors?.inputs.dark?.['gray-850'] // surface-1, what the chat pane is drawn on
      expect(`${one.id}: ${ground !== undefined && chat !== undefined && light(ground) < light(chat)}`).toBe(`${one.id}: true`)
    }
  }
})

test('a stored look this version lacks leaves the theme alone at start', async ($, on) => {
  engine(on, 'a-look-that-was-removed')
  let cleared = false
  on('theme.clear', () => {
    cleared = true
    return { value: { isDrawn: false, reason: 'cleared' } }
  })

  await $.session.start(START)
  expect(cleared).toBe(false)
})

// Builds hand the backdrop's name over as `scene` or as `id`: the plugin must draw from either.
type BackdropName = 'scene' | 'id'
const BACKDROP = (id: string, plugin: string, surface: 'desktop' | 'mobile', name: BackdropName = 'scene') => ({
  plugin: 'looks',
  component: 'Backdrop',
  requestId: 'backdrop',
  surface,
  props: { [name]: id, plugin, glass: { blur: 3, opacity: 0.76 } } as { scene: string; plugin: string; glass: { blur: number; opacity: number } },
}) as const

test('the backdrop draws every look that has a scene', async ($, on) => {
  engine(on, undefined)
  on('command.run', () => ({ text: 'engine' }))
  await $.session.start(START)

  // a scene needs a backdrop to name it, and a backdrop with an id needs a scene to draw
  for (const { id, args, scene } of LOOKS) {
    expect({ id, backdrop: args.backdrop !== undefined }).toEqual({ id, backdrop: scene !== undefined })
  }
  const names = LOOKS.filter(l => l.scene !== undefined).map(l => l.id)
  expect(names.length).toBeGreaterThan(2)

  for (const surface of ['desktop', 'mobile'] as const) {
    for (const plugin of ['looks', 'looks@claude-looks']) {
      for (const id of names) {
        for (const name of ['scene', 'id'] as const) {
          const ui = await $.ui.mount(BACKDROP(id, plugin, surface, name))
          const pictures = await ui.findAll({ type: 'Svg' })
          expect({ id, surface, plugin, name, pictures: pictures.length }).toEqual({ id, surface, plugin, name, pictures: 1 })
          await ui.unmount()
        }
      }
    }
  }
})

// A look with a daylight dress picks it by the local hour, each time it is put on.
test('koi wears jade water by day and night water after dusk', async ($, on) => {
  engine(on, 'koi')
  let hour = 12
  const worn: unknown[] = []
  on('clock.now', () => ({ value: new Date(2026, 10, 16, hour).getTime() }))
  on('theme.set', (_, e) => {
    // builds name the backdrop `id` or `scene`
    const backdrop = (e as unknown as { backdrop?: { id?: string; scene?: string } }).backdrop ?? {}
    worn.push(backdrop.id ?? backdrop.scene)
    return { value: { isDrawn: true, requestId: 'backdrop' } }
  })
  on('command.run', () => ({ text: 'engine' }))

  await $.session.start(START)
  hour = 22
  await $.command.run(look('koi'))
  hour = 7
  await $.command.run(look('koi'))
  expect(worn).toEqual(['koi-day', 'koi', 'koi-day'])

  for (const id of ['koi', 'koi-day']) {
    const ui = await $.ui.mount(BACKDROP(id, 'looks', 'desktop'))
    expect((await ui.findAll({ type: 'Svg' })).length).toBe(1)
    await ui.unmount()
  }
})
