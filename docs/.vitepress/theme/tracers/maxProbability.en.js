// English version: same steps as maxProbability.js, narration switched to English.
import { code, trace as run } from './maxProbability.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
