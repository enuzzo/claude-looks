// The conversation in the app's code type, the font the person picks in Settings (Code font), for looks
// that leave the messages' colors and boxes to the app: only the type changes. Headings and the person's
// messages are in italics, which the code fonts with a cursive italic draw as handwriting.

/** @type {import('claude-code').ThemeSetArgs['style']} */
export const codeType = {
  Text: { fontFamily: ['code'] },
  Heading: { fontFamily: ['code'], italic: true },
  UserMessage: { fontFamily: ['code'], italic: true },
  ToolUse: { fontFamily: ['code'] },
}
