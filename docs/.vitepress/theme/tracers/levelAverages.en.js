// English version: same steps as levelAverages.js, narration switched to English.
import { code, trace as run } from './levelAverages.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
