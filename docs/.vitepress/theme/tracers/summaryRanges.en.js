// English version: same steps as summaryRanges.js, narration switched to English.
import { code, trace as run } from './summaryRanges.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
