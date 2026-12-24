// English version: same steps as nearestExit.js, narration switched to English.
import { code, trace as run } from './nearestExit.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
