// English version: same steps as longestPrefix.js, narration switched to English.
import { code, trace as run } from './longestPrefix.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
