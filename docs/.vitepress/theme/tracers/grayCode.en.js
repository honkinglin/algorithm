// English version: same steps as grayCode.js, narration switched to English.
import { code, trace as run } from './grayCode.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
