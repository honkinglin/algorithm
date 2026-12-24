// English version: same steps as circularDeque.js, narration switched to English.
import { code, trace as run } from './circularDeque.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
