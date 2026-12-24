// English version: same steps as wildcardMatch.js, narration switched to English.
import { code, trace as run } from './wildcardMatch.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
