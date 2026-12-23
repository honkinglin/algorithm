// English version: same steps as sortList.js, narration switched to English.
import { code, trace as run } from './sortList.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
