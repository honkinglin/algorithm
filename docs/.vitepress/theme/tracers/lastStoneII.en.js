// English version: same steps as lastStoneII.js, narration switched to English.
import { code, trace as run } from './lastStoneII.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
