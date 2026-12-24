// English version: same steps as minEffort.js, narration switched to English.
import { code, trace as run } from './minEffort.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
