// English version: same steps as connectNext.js, narration switched to English.
import { code, trace as run } from './connectNext.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
