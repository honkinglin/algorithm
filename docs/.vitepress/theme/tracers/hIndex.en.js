// English version: same steps as hIndex.js, narration switched to English.
import { code, trace as run } from './hIndex.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
