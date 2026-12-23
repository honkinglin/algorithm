// English version: same steps as jumpGameII.js, narration switched to English.
import { code, trace as run } from './jumpGameII.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
