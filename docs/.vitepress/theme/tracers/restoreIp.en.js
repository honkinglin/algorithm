// English version: same steps as restoreIp.js, narration switched to English.
import { code, trace as run } from './restoreIp.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
