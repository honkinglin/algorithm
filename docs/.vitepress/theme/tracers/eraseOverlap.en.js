// English version: same steps as eraseOverlap.js, narration switched to English.
import { code, trace as run } from './eraseOverlap.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
