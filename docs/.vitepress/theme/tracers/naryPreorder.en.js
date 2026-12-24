// English version: same steps as naryPreorder.js, narration switched to English.
import { code, trace as run } from './naryPreorder.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
