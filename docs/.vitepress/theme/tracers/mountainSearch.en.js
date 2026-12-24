// English version: same steps as mountainSearch.js, narration switched to English.
import { code, trace as run } from './mountainSearch.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
