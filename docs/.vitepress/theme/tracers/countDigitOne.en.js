// English version: same steps as countDigitOne.js, narration switched to English.
import { code, trace as run } from './countDigitOne.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
