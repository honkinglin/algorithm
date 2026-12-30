// English version: same steps as compareVersion.js, narration switched to English.
import { code, trace as run } from './compareVersion.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
