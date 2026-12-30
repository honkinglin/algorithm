// English version: same steps as mySqrt.js, narration switched to English.
import { code, trace as run } from './mySqrt.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
