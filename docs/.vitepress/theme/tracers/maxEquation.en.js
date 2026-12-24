// English version: same steps as maxEquation.js, narration switched to English.
import { code, trace as run } from './maxEquation.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
