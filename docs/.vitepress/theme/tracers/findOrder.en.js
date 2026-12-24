// English version: same steps as findOrder.js, narration switched to English.
import { code, trace as run } from './findOrder.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
