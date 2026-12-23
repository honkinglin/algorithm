// English version: same steps as search.js, narration switched to English.
import { code, trace as run } from './search.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
