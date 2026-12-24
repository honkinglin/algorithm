// English version: same steps as stackByQueue.js, narration switched to English.
import { code, trace as run } from './stackByQueue.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
