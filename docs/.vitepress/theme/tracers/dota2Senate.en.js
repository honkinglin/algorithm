// English version: same steps as dota2Senate.js, narration switched to English.
import { code, trace as run } from './dota2Senate.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
