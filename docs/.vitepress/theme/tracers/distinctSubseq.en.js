// English version: same steps as distinctSubseq.js, narration switched to English.
import { code, trace as run } from './distinctSubseq.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
