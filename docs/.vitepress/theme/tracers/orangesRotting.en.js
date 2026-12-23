// English version: same steps as orangesRotting.js, narration switched to English.
import { code, trace as run } from './orangesRotting.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
