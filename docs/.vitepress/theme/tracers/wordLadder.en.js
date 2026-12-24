// English version: same steps as wordLadder.js, narration switched to English.
import { code, trace as run } from './wordLadder.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
