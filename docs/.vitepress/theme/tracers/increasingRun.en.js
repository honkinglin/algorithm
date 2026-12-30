// English version: same steps as increasingRun.js, narration switched to English.
import { code, trace as run } from './increasingRun.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
