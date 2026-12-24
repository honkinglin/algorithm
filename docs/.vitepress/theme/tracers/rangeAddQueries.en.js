// English version: same steps as rangeAddQueries.js, narration switched to English.
import { code, trace as run } from './rangeAddQueries.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
