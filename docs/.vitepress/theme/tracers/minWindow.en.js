// English version: same steps as minWindow.js, narration switched to English.
import { code, trace as run } from './minWindow.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
