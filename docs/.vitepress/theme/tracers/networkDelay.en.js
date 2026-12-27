// English version: same steps as networkDelay.js, narration switched to English.
import { code, trace as run } from './networkDelay.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
