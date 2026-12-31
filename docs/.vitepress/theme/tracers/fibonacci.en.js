// English version: same steps as fibonacci.js, narration switched to English.
import { code, trace as run } from './fibonacci.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
