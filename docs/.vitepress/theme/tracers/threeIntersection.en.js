// English version: same steps as threeIntersection.js, narration switched to English.
import { code, trace as run } from './threeIntersection.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
