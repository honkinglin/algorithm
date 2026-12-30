// English version: same steps as find132.js, narration switched to English.
import { code, trace as run } from './find132.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
