// Every look in the collection. A new look is a folder beside this file,
// exporting a Look as default, and one line here.
import synthwave from './synthwave/index.js'
import basic from './basic/index.js'
import rain from './rain/index.js'
import tide from './tide/index.js'
import abyssal from './abyssal/index.js'
import koi from './koi/index.js'
import xmas from './xmas/index.js'
import luino from './luino/index.js'
import acid from './acid/index.js'
import magenta from './magenta/index.js'
import cobalt from './cobalt/index.js'
import lucciole from './lucciole/index.js'
import dracula from './dracula/index.js'
import monokai from './monokai/index.js'
import tokyo from './tokyo/index.js'
import gruvbox from './gruvbox/index.js'
import mocha from './mocha/index.js'
import nord from './nord/index.js'
import onedark from './onedark/index.js'
import solarized from './solarized/index.js'
import rosepine from './rosepine/index.js'
import everforest from './everforest/index.js'
import kanagawa from './kanagawa/index.js'
import nightowl from './nightowl/index.js'
import ayu from './ayu/index.js'
import poimandres from './poimandres/index.js'
import vesper from './vesper/index.js'

/** @type {readonly import('./types').Look[]} */
export const LOOKS = [
  synthwave,
  basic,
  rain,
  tide,
  abyssal,
  koi,
  xmas,
  luino,
  acid,
  magenta,
  cobalt,
  lucciole,
  dracula,
  monokai,
  tokyo,
  gruvbox,
  mocha,
  nord,
  onedark,
  solarized,
  rosepine,
  everforest,
  kanagawa,
  nightowl,
  ayu,
  poimandres,
  vesper,
]

export const DEFAULT_LOOK = 'synthwave'
