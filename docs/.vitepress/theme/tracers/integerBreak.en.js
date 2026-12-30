// English version: same steps as integerBreak.js, narration switched to English.
import { code, trace as run } from './integerBreak.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
