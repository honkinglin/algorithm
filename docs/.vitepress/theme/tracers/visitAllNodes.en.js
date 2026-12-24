// English version: same steps as visitAllNodes.js, narration switched to English.
import { code, trace as run } from './visitAllNodes.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
