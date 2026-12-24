// English version: same steps as freqStack.js, narration switched to English.
import { code, trace as run } from './freqStack.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
