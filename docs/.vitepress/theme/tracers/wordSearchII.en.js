// English version: same steps as wordSearchII.js, narration switched to English.
import { code, trace as run } from './wordSearchII.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
