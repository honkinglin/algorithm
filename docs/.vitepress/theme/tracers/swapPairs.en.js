// English version: same steps as swapPairs.js, narration switched to English.
import { code, trace as run } from './swapPairs.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
