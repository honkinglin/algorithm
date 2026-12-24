// English version: same steps as robCircle.js, narration switched to English.
import { code, trace as run } from './robCircle.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
