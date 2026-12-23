// English version: same steps as exist.js, narration switched to English.
import { code, trace as run } from './exist.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
