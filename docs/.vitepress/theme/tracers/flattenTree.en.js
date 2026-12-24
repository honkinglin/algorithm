// English version: same steps as flattenTree.js, narration switched to English.
import { code, trace as run } from './flattenTree.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
