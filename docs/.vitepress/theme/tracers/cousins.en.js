// English version: same steps as cousins.js, narration switched to English.
import { code, trace as run } from './cousins.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
