// English version: same steps as repeatedDna.js, narration switched to English.
import { code, trace as run } from './repeatedDna.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
