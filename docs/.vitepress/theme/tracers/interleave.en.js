// English version: same steps as interleave.js, narration switched to English.
import { code, trace as run } from './interleave.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
