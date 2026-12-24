// English version: same steps as happyPrefix.js, narration switched to English.
import { code, trace as run } from './happyPrefix.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
