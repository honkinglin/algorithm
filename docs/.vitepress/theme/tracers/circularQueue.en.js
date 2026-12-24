// English version: same steps as circularQueue.js, narration switched to English.
import { code, trace as run } from './circularQueue.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
