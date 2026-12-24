// English version: same steps as robTree.js, narration switched to English.
import { code, trace as run } from './robTree.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
