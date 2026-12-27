// English version: same steps as reverseWords.js, narration switched to English.
import { code, trace as run } from './reverseWords.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
