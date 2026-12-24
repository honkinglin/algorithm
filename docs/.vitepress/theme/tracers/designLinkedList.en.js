// English version: same steps as designLinkedList.js, narration switched to English.
import { code, trace as run } from './designLinkedList.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
