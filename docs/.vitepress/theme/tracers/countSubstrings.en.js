// English version: same steps as countSubstrings.js, narration switched to English.
import { code, trace as run } from './countSubstrings.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
