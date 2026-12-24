// English version: same steps as findLongestWord.js, narration switched to English.
import { code, trace as run } from './findLongestWord.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
