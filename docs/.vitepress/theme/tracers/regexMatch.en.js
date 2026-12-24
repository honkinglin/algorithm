// English version: same steps as regexMatch.js, narration switched to English.
import { code, trace as run } from './regexMatch.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
