// English version: same steps as queueByHeight.js, narration switched to English.
import { code, trace as run } from './queueByHeight.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
