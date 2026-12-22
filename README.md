# claude-looks

Looks for the Claude desktop and mobile apps: a color theme, and sometimes a slowly moving
scene behind the conversation. One plugin, `looks`, many looks, switched with `/look`.

![Synthwave](docs/screenshots/synthwave-scene.png)

> The terminal and editor integrations draw no looks; the desktop and mobile apps do.
> An unofficial, community collection.

## Install

At the prompt of a Claude Code terminal session:

```
/plugin install looks --marketplace enuzzo/claude-looks
```

Answer `y` to add the marketplace, then pick a scope (user scope puts it in every session).

In the desktop app, where `/plugin` does not run: click **+** next to the prompt box, then
**Plugins**, **Add marketplace** with `enuzzo/claude-looks`, then **Add plugin**.

## Use

| Command | What it does |
|---|---|
| `/look` or `/looks` | lists the looks as buttons, scenes first and then the editor themes, each beside a small picture (desktop and mobile apps), marking the one worn: press one to wear it |
| `/look preview` | the same list with larger pictures |
| `/look <name>` | wears a look; it is remembered, and every new session starts with it |
| `/look off` | back to the app's own look |

A fresh install wears `synthwave`.

> The moving scenes are drawn by the app's backdrop layer, which the desktop app is still rolling
> out: where it is not on yet, a look brings its colors and no scene. Nothing to change in the
> plugin; the scene appears once the app draws backdrops.
>
> If `/look <name>` answers *nothing draws here*, the reason in brackets comes from the app.
> *this host draws no looks* means the surface has no themes (the terminal, an editor).
> *the app refused the theme* means your Claude Code and this plugin disagree on the theme's
> shape: update both (`/plugin` → marketplaces → update, and the app itself), then start a new
> session. Tested with Claude Code 2.1.321 and 2.1.325; a build that names the backdrop `scene`
> rather than `id` is sent that name.

## The looks

### `synthwave`

Dark only. A synthwave dusk kept low and quiet, to work beside for hours, and made only of type. Low on the left, beside the sidebar, a sun set in a halftone of glyphs sits on the horizon, cut by the bands such suns have, between low ridges of slope glyphs. Below it the floor is a field of dots in perspective, the crossings of a neon grid with the lines left out, drifting toward you one row every few seconds. The sky goes from ink to a dusk violet, with a few glyph stars that change shape now and then. Once in a while a light runs along the horizon or a star falls. Hot pink accent; errors stay red, successes go neon mint, warnings amber. Respects *reduce motion*.

| Desktop | Phone |
|---|---|
| ![Synthwave on desktop](docs/screenshots/synthwave-dark-desktop.png) | <img src="docs/screenshots/synthwave-dark-mobile.png" alt="Synthwave on a phone" width="260"> |

### `basic`

Dark only, in two dresses chosen by the hour. An 8-bit home computer of the C64 kind left on, in its own sixteen colours taken down for hours of work: the screen's blue for the ground and the app's surfaces, its light-blue type for the accent. The light-blue border runs down the left edge. At the top, beside the sidebar, in uppercase type, the machine's log: READY., LOAD, PRESS PLAY ON TAPE, SEARCHING, FOUND MOONRISE, LOADING, and a cursor blinking under RUN while the picture holds. While it loads, slow raster stripes in the palette's colours rise through the border, and low on the right, between the conversation and the right panel, a small picture in quadrant blocks, with no frame, its edges thinning out into the blue (at night a crescent moon over a still sea; from 7 in the morning to 7 in the evening the sun over the same sea, with clouds and birds, on a lighter blue) arrives line by line, first in one colour, then coloured in row by row after RUN. It holds for minutes, the moon's road shifting on the water; now and then a small sprite ship sails across. Then the screen clears to a lone cursor, and the machine starts again. Light-blue accent; errors go light red, successes light green, warnings yellow. Respects *reduce motion*.

| Desktop, night | Desktop, day | Phone |
|---|---|---|
| ![Basic at night on desktop](docs/screenshots/basic-dark-desktop.png) | ![Basic by day on desktop](docs/screenshots/basic-day-dark-desktop.png) | <img src="docs/screenshots/basic-dark-mobile.png" alt="Basic on a phone" width="260"> |

### `rain`

Dark only. A quiet curtain of green-phosphor glyphs hanging from the sidebar's edge on the left, thinning toward the middle, on three depths. Every column is faintly there, and now and then two of its glyphs take turns; down it falls a drop of light, a short string of glyphs brightest just behind its pale head, one row at a time at its own slow pace, as a terminal would draw it. Every few minutes a single dim column lights once far out in the empty field, like a thought crossing. Bright green accent; errors stay a muted red, warnings amber. Respects *reduce motion*.

| Desktop | Phone |
|---|---|
| ![Rain on desktop](docs/screenshots/rain-dark-desktop.png) | <img src="docs/screenshots/rain-dark-mobile.png" alt="Rain on a phone" width="260"> |

### `tide`

Dark only. A night sea in glowing glyphs, read cell by cell from pictures made for it. High on the left, beside the sidebar, a full moon with its maria and craters; below it, rows of `- ~ =` in perspective rock gently, their crests running in long bowed lines toward you, and the moon's road of glints breathes on the water. Low on the far right, a sleepy kawaii lighthouse dozes with its yellow lamp low; every two and a half minutes it wakes and its beam turns once, flashing as it faces you (the right panel, open, covers it). Every few minutes a whale surfaces in the moon's road, with a tall spout, or lifts its tail and dives; now and then a star falls into the sea. Mint accent on ink-blue. Respects *reduce motion*.

| Desktop | Phone |
|---|---|
| ![Tide on desktop](docs/screenshots/tide-dark-desktop.png) | <img src="docs/screenshots/tide-dark-mobile.png" alt="Tide on a phone" width="260"> |

### `abyssal`

Dark only. The deep sea, drawn the way ASCII games like Effulgence draw their worlds: glyphs set in 3D and glowing. Low on the left, beside the sidebar, a shaft of light falls from the surface in columns of small block glyphs (░▒▓) that fray into fainter and fainter runs as they sink; in it a manta glides, its glyphs set on its own body in rows that bend with the wings, seen in perspective (the near wing's glyphs larger and brighter), coloured from electric violet through a white core to aquamarine, its wingbeat a slow wave running out to the tips; it only ever swims forward, coming in small from far behind, gliding a while in the light, then swimming on and away until it is gone, and coming again. The light itself moves a little, like caustics: its columns breathe on slow, unaligned periods, the shaft leans a few pixels, and now and then a few paler columns flare. Far off on the right two moon jellies pulse, magenta crowns fading to blue at the rim, tentacles lit from magenta through blue to cyan; lime algae sway at the left, magenta ones at the right. Sea-glass accent on deep teal. Respects *reduce motion*.

| Desktop | Phone |
|---|---|
| ![Abyssal on desktop](docs/screenshots/abyssal-dark-desktop.png) | <img src="docs/screenshots/abyssal-dark-mobile.png" alt="Abyssal on a phone" width="260"> |

### `koi`

Dark only, in two dresses chosen by the hour. A still pond seen from above, drawn the way ASCII games like Effulgence draw their creatures, in the band at the top right between the conversation and the right panel. Two koi glide there, a large, bright kohaku (warm white with vermilion patches) and a smaller, deeper sanke with ink marks as well: each rises from the deep, glides along a straight run and sinks away again, like abyssal's manta. Each is glyphs set on the body in 3D (the koi is a real 3D solid, `tools/scenes/koi.mjs`), coloured by the part of the coat each lies on, with pale veils of fins and a forked tail, in a soft bloom; its stroke is a wave running from head to tail. They pass under lily pads of block mosaic whose lotus lie open by day and closed at night; on the left a small lily floats alone, faint rings opening around it. The light in the water is block glyphs, breathing slowly; rings of dots open in the near koi's wake, and every few minutes a petal comes down. The water itself is shaded in block glyphs, lighter toward the top left. From 7 in the morning to 7 in the evening it is muted jade; after dusk it is ink-teal going to indigo. Vermilion accent. Respects *reduce motion*.

| Desktop, night | Desktop, day | Phone |
|---|---|---|
| ![Koi at night on desktop](docs/screenshots/koi-dark-desktop.png) | ![Koi by day on desktop](docs/screenshots/koi-day-dark-desktop.png) | <img src="docs/screenshots/koi-dark-mobile.png" alt="Koi on a phone" width="260"> |

### `xmas`

Dark only. A snowy village at night, in the style of abyssal: a mosaic of glowing characters (`*` for the snow, `#` for anything coloured or lit, `+` for the dark), read cell by cell from a picture made for this look (`tools/scenes/xmas/reference.png`) and laid in the two bands no panel covers. On the left, between the sidebar and the conversation, cottages under thick snow with warm amber windows, strings of fairy lights along the eaves and a snowman with a red scarf; on the right, between the conversation and the right panel, a kawaii snowplow with round headlight eyes, a smile, pink cheeks and a sunny yellow blade, under street lamps shaped like giant candy canes. The middle is night sky. Snow falls over everything in three layers at three speeds, smooth and seamless, swaying gently; the fairy lights on the eaves glow up in turn, a string every few seconds, fading up and down, never all at once, and the windows breathe. Candy-cane red accent on deep navy. Respects *reduce motion*.

| Desktop | Phone |
|---|---|
| ![Xmas on desktop](docs/screenshots/xmas-dark-desktop.png) | <img src="docs/screenshots/xmas-dark-mobile.png" alt="Xmas on a phone" width="260"> |

### `luino`

Dark only. For a rainy winter at the computer: no landscape, just colour. A flat night of ink blue going to violet, a magenta haze low on the left and a cold cyan one high on the right, under a weave of ASCII so faint it is felt more than seen. Every few seconds, beside the conversation (never under it: the fragments move with the window's width, and hide where there is no room), a few lines of code surface from the dark in pink, cyan and violet, decode out of noise, hold with a pulsing cursor, glitch once and scramble away. They are written in Netmilk Studio's voice: milk, cookies, pixels, and `gravity = undefined`. The look also restyles the conversation itself: everything in code type, your messages in a violet bubble with a thin neon rim. Soft pink accent. Respects *reduce motion*.

| Desktop | Phone |
|---|---|
| ![Luino on desktop](docs/screenshots/luino-dark-desktop.png) | <img src="docs/screenshots/luino-dark-mobile.png" alt="Luino on a phone" width="260"> |

### `acid`

Dark only. The first of three plain nights with one neon sign each, in the colours of [netmilk.ch](https://netmilk.ch). On a near-black violet, one wave of lime halftone dots glows low on the left, with a faint echo at the far right, and breathes so slowly you catch it only when you look back. Acid lime accent; errors pink-red, successes mint, warnings amber. Respects *reduce motion*.

| Desktop | Phone |
|---|---|
| ![Acid on desktop](docs/screenshots/acid-dark-desktop.png) | <img src="docs/screenshots/acid-dark-mobile.png" alt="Acid on a phone" width="260"> |

### `magenta`

Dark only. A neon ring on plum-black: a close string of dots for the tube, slanted strokes around it for the light it throws, and its reflection in dashes on the floor below. It stands on the left and breathes slowly. Hot magenta accent, lime for successes. Respects *reduce motion*.

| Desktop | Phone |
|---|---|
| ![Magenta on desktop](docs/screenshots/magenta-dark-desktop.png) | <img src="docs/screenshots/magenta-dark-mobile.png" alt="Magenta on a phone" width="260"> |

### `cobalt`

Dark only. Square pixels, packed in the lower left corner and dissolving as they climb into a blue-black night, a few of them pink, glimmering in five slow groups. Electric blue accent. Respects *reduce motion*.

| Desktop | Phone |
|---|---|
| ![Cobalt on desktop](docs/screenshots/cobalt-dark-desktop.png) | <img src="docs/screenshots/cobalt-dark-mobile.png" alt="Cobalt on a phone" width="260"> |

### `lucciole`

Dark only. A summer meadow at night (*lucciole* are fireflies). A great tree stands on the left, its leaves glyphs set in 3D on round boughs, moonlit from the upper left and warmed from below; around it and over the grass, fireflies glow up in turn, each on a cycle of its own. Every three and a half minutes a fox trots in behind the tree and is lost in the dark grass. Firefly-yellow accent on green-black. Respects *reduce motion*.

| Desktop | Phone |
|---|---|
| ![Lucciole on desktop](docs/screenshots/lucciole-dark-desktop.png) | <img src="docs/screenshots/lucciole-dark-mobile.png" alt="Lucciole on a phone" width="260"> |

### Editor themes

Dark only, fifteen of them: the famous code editors' themes, for working at night. Each keeps its theme's own accents and text colour on a page darker than the original, colours the code with the same theme, and sets the whole conversation in code type, like a terminal. Behind it there is almost nothing: one small sign on the left, faint and perfectly still.

| | | |
|---|---|---|
| ![Dracula on desktop](docs/screenshots/dracula-dark-desktop.png)<br>`dracula`: [Dracula](https://github.com/dracula/dracula-theme), a crescent moon in purple dots | ![Monokai on desktop](docs/screenshots/monokai-dark-desktop.png)<br>`monokai`: [Monokai](https://github.com/microsoft/vscode/tree/main/extensions/theme-monokai), the tildes of an empty vim buffer | ![Tokyo Night on desktop](docs/screenshots/tokyo-dark-desktop.png)<br>`tokyo`: [Tokyo Night](https://github.com/folke/tokyonight.nvim), a skyline of lit windows |
| ![Gruvbox on desktop](docs/screenshots/gruvbox-dark-desktop.png)<br>`gruvbox`: [Gruvbox](https://github.com/morhetz/gruvbox), a shell prompt | ![Catppuccin Mocha on desktop](docs/screenshots/mocha-dark-desktop.png)<br>`mocha`: [Catppuccin Mocha](https://github.com/catppuccin/catppuccin), a cup of coffee | ![Nord on desktop](docs/screenshots/nord-dark-desktop.png)<br>`nord`: [Nord](https://github.com/nordtheme/nord), three peaks |
| ![One Dark on desktop](docs/screenshots/onedark-dark-desktop.png)<br>`onedark`: [One Dark](https://github.com/atom/one-dark-syntax), a pair of curly braces | ![Solarized dark on desktop](docs/screenshots/solarized-dark-desktop.png)<br>`solarized`: [Solarized dark](https://github.com/altercation/solarized), a low sun | ![Rosé Pine on desktop](docs/screenshots/rosepine-dark-desktop.png)<br>`rosepine`: [Rosé Pine](https://github.com/rose-pine/rose-pine-theme), a rose |
| ![Everforest on desktop](docs/screenshots/everforest-dark-desktop.png)<br>`everforest`: [Everforest](https://github.com/sainnhe/everforest), two firs | ![Kanagawa on desktop](docs/screenshots/kanagawa-dark-desktop.png)<br>`kanagawa`: [Kanagawa](https://github.com/rebelot/kanagawa.nvim), seigaiha waves | ![Night Owl on desktop](docs/screenshots/nightowl-dark-desktop.png)<br>`nightowl`: [Night Owl](https://github.com/sdras/night-owl-vscode-theme), an owl |
| ![Ayu dark on desktop](docs/screenshots/ayu-dark-desktop.png)<br>`ayu`: [Ayu dark](https://github.com/ayu-theme/ayu-colors), a sweetfish (*ayu*) | ![Poimandres on desktop](docs/screenshots/poimandres-dark-desktop.png)<br>`poimandres`: [Poimandres](https://github.com/drcmda/poimandres-theme), a constellation | ![Vesper on desktop](docs/screenshots/vesper-dark-desktop.png)<br>`vesper`: [Vesper](https://github.com/raunofreiberg/vesper), the evening star |

**Your own font.** These looks (and `luino`) use the app's code font, which you choose in the desktop app: Settings → Claude Code → Code font, where you type the name of any monospaced font installed on your computer. Headings and your messages are in italics, so a font with a cursive italic draws them as handwriting.

The palettes belong to their authors, linked above; the signs are drawn here. Vesper has only three colours, so its amber and violet are added.

## Make a look

Read [docs/DIRECTION.md](docs/DIRECTION.md) first: what a look here is made of, how slow it moves, and
the register of which looks are reworked.

1. Make `hooks/looks/<name>/` with:
   - `palette.js`: colors through `makeColors` from `hooks/make-colors.js` (surface and text
     anchors per mode, plus `accent`, `danger`, `success`, `warning`, `pro`). No line of its
     `problems` may start with "Desktop won't paint", or the app ignores the whole look.
   - `scene.js` (optional): an SVG string with a `viewBox` and
     `preserveAspectRatio="xMidYMid slice"`, animated by CSS in its own `<style>` only, under
     131,072 characters, with nothing important in the middle (the words) or at the foot (the
     prompt box).
     The scenes here are generated by the scripts in `tools/scenes/` (seeded, so a run without
     changes writes the same file): edit the script, run it with `node`, never the `scene.js`.
     The script also exports a `POSTER` from `scene.js`: a still SVG of the scene, 320 by 180 and
     under 12,000 characters, which `/look preview` draws instead of the live scene.
   - `index.js`: a default export shaped like `Look` in `hooks/looks/types.d.ts`. A look that follows the
     time of day adds a `day` dress (its own `args` and `scene`, and the local `hours` it is worn
     between), as `koi` does; `tools/preview.mjs` shoots it as `<name>-day`.
2. Add it to `LOOKS` in `hooks/looks/index.js`.
3. Check it (and see [AGENTS.md](AGENTS.md) for the gitleaks checks before a commit):
   ```bash
   claude plugin validate .claude-plugin/plugin.json
   ```
   ```bash
   claude plugin test .
   ```
   And check the scene as the desktop app will. The app throws away a scene that is not
   well-formed XML or fails its validator, and it freezes one that costs too much to draw: it
   times every frame, and a scene over its budget runs about 3 seconds, then stops on its first
   frame. This script runs all three checks in headless Chrome for Testing
   (`npx playwright install chromium`); `tools/release.sh` refuses a scene that fails it:
   ```bash
   node tools/qa/scenes.mjs <name>
   ```
   Then look at it as the app will frame it, with the sidebar and the right panel open and closed, at
   four window sizes and on a phone (where the subject goes is in [docs/DIRECTION.md](docs/DIRECTION.md),
   under Layout):
   ```bash
   node tools/qa/layout.mjs <name> --guides
   ```
   Keep the cost under 2.5 ms on the bench. What makes a frame cheap is in
   [docs/DIRECTION.md](docs/DIRECTION.md).
4. Shoot its pictures for this README: the app's window at 1920 × 1080 with the sidebar and the right
   panel open, a phone, and the scene alone, in headless Chrome for Testing:
   ```bash
   node tools/preview.mjs <name>
   ```
5. Try it live: add this folder as a marketplace, so edits need only `/reload-plugins`.
   ```bash
   claude plugin marketplace add .
   ```
   ```bash
   claude plugin install looks@claude-looks
   ```

`hooks/make-colors.js` and `.d.ts` come from Claude Code's plugin-authoring skill. Copy them
again when Claude Code updates: an old copy falls behind the design system.

Ideas for looks are welcome as issues; looks themselves as pull requests. Keep them your own
art: the spirit of a place or an era, never someone else's logo, artwork or font.

## License

[MIT](LICENSE).
