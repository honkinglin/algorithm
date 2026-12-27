// English version: same steps as taskScheduler.js, narration switched to English.
import { code, trace as run } from './taskScheduler.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
