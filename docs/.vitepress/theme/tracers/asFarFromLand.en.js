// English version: same steps as asFarFromLand.js, narration switched to English.
import { code, trace as run } from './asFarFromLand.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
