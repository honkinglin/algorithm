// English version: same steps as stockFee.js, narration switched to English.
import { code, trace as run } from './stockFee.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
