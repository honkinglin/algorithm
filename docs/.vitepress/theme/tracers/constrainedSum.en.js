// English version: same steps as constrainedSum.js, narration switched to English.
import { code, trace as run } from './constrainedSum.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
