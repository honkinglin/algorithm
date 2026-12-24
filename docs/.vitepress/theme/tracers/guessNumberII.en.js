// English version: same steps as guessNumberII.js, narration switched to English.
import { code, trace as run } from './guessNumberII.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
