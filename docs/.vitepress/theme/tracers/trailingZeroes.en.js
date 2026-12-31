// English version: same steps as trailingZeroes.js, narration switched to English.
import { code, trace as run } from './trailingZeroes.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
