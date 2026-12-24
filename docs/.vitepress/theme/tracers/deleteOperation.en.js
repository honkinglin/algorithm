// English version: same steps as deleteOperation.js, narration switched to English.
import { code, trace as run } from './deleteOperation.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
