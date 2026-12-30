// English version: same steps as stockSpanner.js, narration switched to English.
import { code, trace as run } from './stockSpanner.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
