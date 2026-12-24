// English version: same steps as removeAdjacentK.js, narration switched to English.
import { code, trace as run } from './removeAdjacentK.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
