// English version: same steps as getIntersectionNode.js, narration switched to English.
import { code, trace as run } from './getIntersectionNode.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
