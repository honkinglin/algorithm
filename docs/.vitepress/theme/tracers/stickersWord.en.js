// English version: same steps as stickersWord.js, narration switched to English.
import { code, trace as run } from './stickersWord.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
