// English version: same steps as generatePascal.js, narration switched to English.
import { code, trace as run } from './generatePascal.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
