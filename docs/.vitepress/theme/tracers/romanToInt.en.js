// English version: same steps as romanToInt.js, narration switched to English.
import { code, trace as run } from './romanToInt.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
