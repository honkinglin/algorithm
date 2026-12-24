// English version: same steps as naryPostorder.js, narration switched to English.
import { code, trace as run } from './naryPostorder.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
