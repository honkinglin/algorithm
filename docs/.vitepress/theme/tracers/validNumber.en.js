// English version: same steps as validNumber.js, narration switched to English.
import { code, trace as run } from './validNumber.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
