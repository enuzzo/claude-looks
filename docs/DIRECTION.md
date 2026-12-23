# Direction

How a look in this collection is made, and where each one stands. Read it before touching a scene.

## The idea

A look sits behind hours of work. It should feel like a window left open on something quiet and
strange, never like a screensaver competing with the words. Calm, slow, a little mysterious; the
longer you look, the more you notice.

The model is the set of backdrops shown when themes came to Claude Code: a soft field of colour, mostly
empty, and one small subject held at an edge or in a corner (a mosaic turtle, a halftone sun, a stand of
ASCII pines). The middle, where the conversation sits, stays clear.

## Rules

1. **Code is the material.** Glyphs, block mosaics, halftone dots, dot matrices, type set on a grid,
   and solids drawn in glyphs set in 3D at build time (`tools/scenes/glyph3d.mjs`, see "The house
   style" below; the older grid raymarcher is `tools/scenes/ascii3d.mjs`). No photographs, no
   painted or generated images, no cartoon vector drawings (outlined shapes filled with flat colour).
   Gradients are for light and atmosphere only: a sky, a glow, a haze.
2. **One subject, in the open field.** Each look has one subject, plus at most one or two quiet
   companions, placed on the grid below (Layout): in the band beside the conversation that no panel of
   the app covers, never under the sidebar or the right panel, never across the conversation or the
   prompt box.
3. **Slow.** Ambient cycles last 20 s or more; a crossing takes minutes; a subject's own motion (a wing,
   a flame, a wave) takes 8 to 20 s per cycle, as a smooth wave through the body (the house style,
   below), not as pages of poses. If you notice it move from the corner of your eye while reading, it is
   too fast. A creature only moves the way its body points: it never swims backwards; to leave, it goes
   on ahead and away, smaller and fainter, and comes back the same way.
4. **Rare events, never in sync.** A surprise (a visitor, a falling star, a light passing) comes on a
   long cycle, minutes apart, with durations that share no factor (co-prime: 151 s, 487 s, 613 s), so
   the scene never visibly loops.
5. **Depth.** Two or three layers at different sizes, brightness and speeds. Far is smaller, dimmer,
   closer to the ground colour and slower.
6. **Nothing arbitrary.** Every element has a reason, a place and a pace chosen by hand. Seeded
   randomness is for texture (the scatter of plankton, the grain of a halftone), never for composition:
   the subject, its path and its timing are designed. A scene generator run twice writes the same file.
7. **Dark and low.** Contrast lives in the subject; the ground stays close to `surface-0`. The glass
   over the scene is light (blur 3 to 8, opacity 0.3 to 0.55) so the type of a glyph scene still reads.
8. **Still is composed.** Under *reduce motion* every animation stops, and the frame left must be a
   finished picture: subject in place, no half-faded frames, no event caught mid-way.
9. **Budget.** A scene under 131,072 characters (aim for half); a poster (below) under 12,000. What
   matters more is the cost of drawing one frame. The desktop app plays a scene as an image and times
   each frame; when the mean over 3 s passes 5.56 ms it stops the scene for good on a still copy (the
   "runs 3 seconds, then snaps to its first frame"). `node tools/qa/scenes.mjs` times it the same way:
   aim under 2.5 ms, and `tools/release.sh` refuses anything over 4.5. What makes a frame cheap, measured
   (2026-11-17, on this bench):
   - **One pose, not a flipbook.** Every page of a flipbook is drawn on every frame, shown or not
     (abyssal's manta: one pose 2.6 ms, four 3.5, ten 5.6). Draw a creature once and move parts of it
     (the house style, below). Where pages are unavoidable, switch them with `visibility` and `steps()`:
     a cross-fade with `opacity` costs six times as much.
   - **Count the glyphs.** The app redraws the whole scene on every frame, so every glyph costs, still
     or moving: about 0.6 ms per thousand on this bench. Five lily pads of small glyphs cost more than
     three koi; drawn in a few large block glyphs (`░▒▓█`) they cost a third. Keep a scene under about
     3,500 glyphs, patterns included.
   - **No filter inside a moving group.** A bloom (`feGaussianBlur`) is cheap on a group that holds its
     movers, recomputed whole when it sits inside one that moves.
   - **Patterns for texture.** Glyphs in a `<pattern>` tile are drawn once and repeated: a hundred
     columns of block glyphs (abyssal's light) cost almost nothing, painted as a few paths grouped by
     brightness. Painted as one rect each, they cost 15 ms. Keep the tile small (a few hundred glyphs).
   - **`steps()` on slow drifts and fades**, the slower the better: smooth timing redraws every frame.
     But never on a creature's travel, which then visibly jumps (koi 0.5.5: the whole lap stepped about
     the circle's centre, 5 to 13 jumps a second). Travel runs `linear`; it is the turning that costs.
     Text turned smoothly is redrawn afresh every frame (koi: no lap 0.8 ms, stepped lap 2.2, smooth lap
     3.7). So a creature that circles glides along a polygon of translate keyframes (72 sides is under
     half a unit off the circle), and only its heading turns in `steps()` of half a degree about its own
     middle, too small to see under the body's wave.
   - **One `<text>` per row**, never one per glyph; **flat fills** on moving type, not gradients; **no
     masks** on moving parts; **few moving elements**.
   - **Never flash.** No large, fast changes of brightness or of red: the app stops those too.
   - **Write copies out.** The app draws `<use>`, but a copy written out is cheaper to draw (abyssal:
     3.3 ms against 4.9). Generators pass their output through `tools/scenes/inline-uses.mjs`; a copy
     has no id, so style it by class, never by `#id`.
10. **Valid, or nothing.** The app throws away a scene that is not well-formed XML (one duplicate
   attribute is enough) or that fails its validator: only `href="#id"` and `url(#id)`, no `data:`, no
   backslash, no `<image>` or `<foreignObject>`, listed CSS functions and at-rules only. The still copy
   it falls back on has every animation removed, so the base state must be the finished picture: nothing
   at `opacity:0` waiting for a keyframe to fade it in.

## The house style: glyphs set in 3D

How the reworked looks draw a creature (abyssal's manta and jellies, the koi), and how every look should
from now on. It came from studying Effulgence, an ASCII RPG whose world is text in 3D space.

- **Glyphs on the body, not on a grid.** `surface()` in `tools/scenes/glyph3d.mjs` samples the body's
  own surface (a signed distance field) on a lattice in its own coordinates, so the rows of glyphs
  follow the body and bend with it, and projects them in perspective: near glyphs larger and brighter,
  far ones smaller and dimmer. `glyphSvg()` writes them as a few `<text>` lists grouped by size and
  colour.
- **Colour along the body, from its own parts.** Each glyph takes its colour from where it lies (a
  span from wingtip to wingtip, a coat's red patch or ink mark, a fin) times its light; a glyph from a
  ramp chosen by that light, stretched over the pose's own range.
- **Bloom.** One `feGaussianBlur` merged under the glyphs, on the group that holds the moving parts.
- **Motion as a wave through one pose.** Draw one pose, cut it into strips across the direction of
  motion (along a wing's span, along a fish's body), and move each strip with its own
  `translateY`, `ease-in-out`, phased a little later toward the tip or tail. It reads as a wingbeat or
  a stroke running through the body, smooth, and costs one pose (abyssal's manta: the gold standard).
- **Accents.** A deep, dark ground and one or two vivid colours that answer the subject (magenta
  jellies and algae by a teal manta; a lotus on lime pads by white and vermilion koi).

## Layout: the app's grid

The scene fills the whole window, under everything. Measured in the desktop app (2026-11-17, in CSS
pixels; `APP` in `tools/qa/layout.mjs` holds them, change them there when the app changes):

| Part | Size | What it does to the scene |
|---|---|---|
| title bar | 40 px at the top | drawn over the scene |
| sidebar | 236 px from the left, when open | opaque: hides what is under it |
| right panel | 296 px from the right, when open | opaque: hides what is under it |
| conversation column | 680 px, centred between the open panels | glass behind it (the look's blur and tint), fading out 48 px past each side |
| prompt box | 712 × 42 px, 40 px from the foot, centred like the column | opaque |

Panels are px, the scene scales with the window (`slice`: by the larger of width/1600 and height/1000),
so the same viewBox point lands in a different place on each screen. Worked out for a 1600 × 1000
viewBox at the usual windows (1280 × 800 to 3440 × 1440), with the panels open and closed:

- **The open field is the left band, 270 to 550 units from the left edge, with `xMin…` anchoring.**
  From 1440 px up it is clear with the sidebar open or closed, and the right panel never reaches it;
  with both panels open, or on a 1280 px window, part of it slides under the column's glass, where a
  subject still shows, softened. Put the subject here: its middle near 400, nothing that must be read
  past 550.
- **0 to 270 from the left is the sidebar band**: gone whenever the sidebar is open. Only what may
  vanish goes there: an edge, a frame, a haze.
- **The right band (0 to 290 units from the right, `xMax…`)** is clear only while the right panel is
  closed, and wholly covered when it opens. A subject there disappears with the panel: use it only for a
  companion, never for the subject.
- **The band between the column and the right panel** (koi, 2026-11-18), with `xMax…` anchoring: x 1150
  to 1340 is clear with both panels open from 1728 px up (1920: 1098 to 1353; 2560: 1024 to 1415), and
  lies by the glass's soft edge when the panel closes. Narrow (at 1512 px only 1179 to 1287), so a subject
  there runs along it, not across. Whatever lies further right is a companion the open panel covers.
  Check the panel-open sheets above all: that is how the owner works.
- **Height:** wide windows crop the top (16:9 by 100 units, 21:9 by 330), so anchor at the foot
  (`…YMax`) and keep what matters between 340 and 960.
- **The middle** (the column) is under glass and text: only ground, light and haze, nothing with edges.
- **Phone:** the conversation covers the whole width; the scene is a soft field behind glass. The
  subject's colours and light must still read there, its shapes need not.

## Colours: the whole interface

A look dresses the app, not only the backdrop. `makeColors` (hooks/make-colors.js) takes:

- the gray ramp, anchored at `surface-0` to `surface-3` (page, sidebar and panels, cards, raised parts)
  and `text-primary`, `text-secondary`, `text-muted`: **set all seven**. Every border, ring, divider,
  field and the prompt box's outline is derived from this ramp (an alpha of the text over the surface),
  so it is set here or nowhere; there is no per-token override, and type faces cannot be changed.
- the five roles, `accent`, `danger`, `success`, `warning`, `pro`: **set all five**, from the look's own
  world (the machine's palette, the sunset's neon), lifted until they read on `surface-3`.
- `git`: added, removed, modified, merged, from the same roles.

`surface-0` is the colour of the scene's ground under the column, so page and scene meet without a seam,
and the glass `tint` is the same colour. Surfaces stay within a few steps of each other (the sidebar and
panels are big flat areas: a bright one shouts). The `problems` list notes every pair under its contrast
target: keep it no longer than the published looks' (6 to 13 lines), and never let a line start with
"Desktop won't paint".

## Check it by eye, always

Numbers pass scenes that look wrong. Before a look ships, and after every change to its scene, palette
or glass, look at it in the app's frame:

```bash
node tools/qa/layout.mjs <look> --guides
```

It draws the look (each dress) behind a stand-in of the desktop app in the look's own colours: four
window sizes, each with the sidebar and the right panel open and closed, and a phone. With `--guides`
the open field is outlined in green, the column and the prompt box in red, the panels hatched. Open every
sheet and check: the subject is in the green field with the sidebar open; nothing is lost under a panel
that matters; the column's text reads over the scene; the sidebar, panels, prompt box and roles look like
one world with the scene. Then look at it in the app itself.

## Making one

- Scenes come from `tools/scenes/*.mjs`, seeded, never edited by hand.
- Each look also exports a `poster`: a still, small SVG (`<svg viewBox=... width="320" height="180">`)
  of the scene's composition, drawn by `/look preview`. The preview never embeds a whole scene: sixteen
  animated scenes in one message is more than the app will draw.
- A look may carry a second dress for daylight (`day` in its `index.js`: its own palette and scene, from
  the same generator and within the same budget), worn by the local hour, read when the look is put on. No timers that
  redraw the backdrop: each change to its tree replaces the scene and restarts its animations.
- Check a scene in motion, not only in stills: render frames at 30 fps over 10 s and watch them.
- Check it in the app's frame with `node tools/qa/layout.mjs <id> --guides` (Check it by eye, above), and
  shoot the README pictures with `node tools/preview.mjs <id>`.

## Register

Only reworked looks are published. The others wait in `drafts/` (ignored by git, local only)
until they meet this standard.

| Look | Rework | Subject |
|---|---|---|
| `abyssal` | **done** (2026-11-17, Effulgence rework) | a manta of glyphs set in 3D (tools/scenes/glyph3d.mjs), glowing, in a shaft of light made of block glyphs, low on the left; 3D-glyph moon jellies with coloured tentacles on the right; lime and magenta algae |
| `synthwave` | **done** (2026-11-17, calmer rework) | a banded sun of type on the horizon in the open field on the left, low glyph ridges, a field of grid dots drifting toward you; rare horizon light and falling star |
| `tide` | **done** (2026-11-23, picture rework) | read cell by cell from Codex pictures in xmas's way (tools/scenes/tide/, the owner's picks; reading shared in tools/scenes/mosaic.mjs): a full moon high in the open field on the left; the moon's road of `=` glints breathing in three sets; the rest of the sea drawn in code, 28 perspective rows of small glyphs (4 to 11 units) in pattern tiles whose crests lie on bowed lines spreading toward the viewer, rocking in 8 bands on a sine stepped by a third of a unit (smooth it cost 1.4 ms of the frame); a sleepy kawaii lighthouse low on the far right (x 1465, xMidYMax: clear of the column's glass with the right panel closed, covered by it open, the owner's call), drawn two cells to each of the picture's glyphs, its face a plate of fine blocks mirrored left to right, its lamp warm yellow and dozing, waking every 157 s for a beam of glyphs that turns once (scaleX through 0, a radial glow flashing as it faces the viewer), hidden by visibility between; a whale every 263 s, the back with a spout, half a cycle later the tail lifting and diving, each pose over a dark backing, hidden by visibility while away; rare falling stars. Nothing festive (the owner's call) |
| `koi` | **done** (2026-11-18, top right) | two koi of glyphs set in 3D (kohaku, sanke) with fins and forked tails, gliding straight runs like the manta (rise, glide, sink, never a turn) in the band between the conversation and the right panel (x 1150 to 1340, xMaxYMin: clear with both panels open from 1728 px; the owner's placement, low on the left they passed under fresh text); lily pads of block mosaic further right, lotus open by day and closed at night; a small lily floating alone on the left with faint rings; water and light shaded in block glyphs, no gradient; no caustics |
| `xmas` | **done** (2026-11-18, new; 0.6.2 finer) | a snowy village at night read cell by cell from a picture made for it (Codex, in abyssal's style, the owner's pick of seven): 1.6 cells to each of the picture's glyphs (about 6 px), each cell one glyph in its own colour (`*` snow, `#` colour and light, `+` the dark), colour pushed to the picture's measured saturation and value; drawn as pattern-stroked lines in cell units (a run of cells is one `h` of whole numbers: 116,000 characters for 12,000 cells, 3 ms; as <text> 2,300 cells cost 4 ms); cottages and snowman in the left band, kawaii snowplow in the right band, candy-cane lamps beyond (xMidYMax); snow in three layers whose fall loops by exactly one tile and whose sway is a separate ease (a drift inside the fall's loop snapped back at every turn); fairy lights glowing up in turn, one string every 2.5 s |
| `luino` | **done** (2026-11-25, new) | no subject in the usual sense: a flat field of ink and violet with a magenta haze low on the left and a cyan one high on the right, under a faint ASCII weave in a large pattern tile; seven fragments of code in Netmilk's voice (Vibemilk's `docs/brand-voice.md`) surface in the open bands on prime cycles (31 to 59 s, a new one every 6 s or so), decoding out of noise in six pages as they rise out of the dark, holding with a pulsing cursor, glitching once and scrambling away. Media queries on the window's width and shape move each fragment (or hide it) so it never lies under the conversation column or its glass in the three panel states; none on phones or windows taller than 13:10. The text of a scene may not hold `@x` or `name(` (the scramble's noise once did, and the desktop app drew nothing: 0.7.0). The first look with a `style`: the conversation in code type, the person's messages in a violet bubble with a neon rim (the owner's call) |
| `acid`, `magenta`, `cobalt` | **done** (2026-12-22, new) | the plain ones, one generator (tools/scenes/neon.mjs), one sign each in netmilk.ch's colours: a wave of lime halftone dots, a neon ring of type with its reflection, blue pixels dissolving out of the lower left corner. Reworked 2026-12-23 at the owner's word, since the first version breathed too slowly to be seen: the wave rolls (8 s), a light runs round the ring (6 s), the pixels rise and dissolve (16 s). All of a scene steps together on one beat, eight times a second and never sixty (acid 6.8 ms smooth, 1.7 stepped, on the Intel Mac). Like `lucciole`, the conversation in the app's code type and nothing else restyled (hooks/looks/code-type.js) |
| `lucciole` | **done** (2026-12-22, new) | a tree in the open field on the left (x 335), eight boughs of glyphs set in 3D swaying a few units; grass in rows, dark under the conversation; sixteen fireflies on prime cycles; a fox every 211 s, trotting behind the trunk and fading before the column. Every motion steps on one beat of a fifth of a second (about 2.6 ms on the Intel Mac) |
| `dracula`, `monokai`, `tokyo`, `gruvbox`, `mocha`, `onedark`, `solarized`, `rosepine`, `kanagawa`, `nightowl`, `ayu`, `poimandres` | **done** (2026-12-23, new) | the editor themes (`family: 'editor'`), for the owner's nights: famous palettes on a page darker than the original, the conversation in the app's code type, on a plain page with no backdrop; only `dracula`, `monokai` and `nightowl` keep one small still sign in the open field, never an animation (the owner's picks, 2026-12-23; tools/scenes/editor.mjs; what they share is hooks/looks/editor.js). The pages of `dracula` (indigo), `tokyo` (navy) and `monokai` (petrol) are near-black blues: the owner wants no browns, and no grays, behind the night looks (2026-12-23), but for `gruvbox`, which keeps its first warm near-black at his word. The app's editor pane is drawn on its code theme's own ground, which a look can only pick from the app's list, and he wants it darker than the chat in every look: `hooks/looks/dark-code.js` names the one they share (#0a0c10), `gruvbox` takes `vitesse-dark` (#121212). Accents and words stay as published where they read (4.5:1 on `surface-3`), else makeColors lifts them; `text-primary` is lifted toward white only as far as the borders drawn from it need, and the replies take the published text colour through `style` |
| `nord`, `everforest`, `vesper` | withdrawn to `drafts/` after 0.9.0 (too gray for the owner) | |
| `mosaic-sky` | withdrawn to `drafts/` | |
| `dot-matrix` | withdrawn to `drafts/` | |
| `rain` | **done** (2026-11-16) | a slow curtain of glyph rain hanging from the sidebar's edge, three depths; a rare lone column in the empty field |
| `basic` | **done** (2026-11-17, C64 rework) | an 8-bit machine's screen: its log at the top left by the sidebar, a frameless block-mosaic moon (the sun by day) low on the right, just clear of the right panel, dissolving into the blue (the owner's placement) loading from tape in the bottom-left, raster stripes in the light-blue border; a rare sprite ship |
| `neon-punk` | withdrawn to `drafts/` (its wall is a generated image) | |
| `cyberpunk` | withdrawn to `drafts/` | |
| `aurora` | withdrawn to `drafts/` | |
| `steampunk` | withdrawn to `drafts/` | |
| `solarpunk` | withdrawn to `drafts/` | |
| `atomic-age` | withdrawn to `drafts/` | |
| `zen-garden` | withdrawn to `drafts/` | |
| `kawaii` | withdrawn to `drafts/` | |
