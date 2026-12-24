// English version: same steps as deleteListNode.js, narration switched to English.
import { code, trace as run } from './deleteListNode.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
