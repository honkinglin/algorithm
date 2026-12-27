// English version: same steps as countBits.js, narration switched to English.
import { code, trace as run } from './countBits.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
