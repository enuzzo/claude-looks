import type { Look } from './looks/types'

/** An SVG card of the look: its scene, with a mock panel per mode in its colors. */
export declare function previewCard(look: Look): string

/** A small SVG card of the look for the `/look` list, ringed in its accent when worn. */
export declare function thumbCard(look: Look, isWorn: boolean): string
