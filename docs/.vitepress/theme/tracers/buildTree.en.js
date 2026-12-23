// English version: same steps as buildTree.js, narration switched to English.
import { code, trace as run } from './buildTree.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
