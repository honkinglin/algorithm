// English version: same steps as bullsCows.js, narration switched to English.
import { code, trace as run } from './bullsCows.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
