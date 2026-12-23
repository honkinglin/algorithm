// English version: same steps as singleNumber.js, narration switched to English.
import { code, trace as run } from './singleNumber.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
