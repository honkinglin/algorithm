// English version: same steps as intToRoman.js, narration switched to English.
import { code, trace as run } from './intToRoman.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
