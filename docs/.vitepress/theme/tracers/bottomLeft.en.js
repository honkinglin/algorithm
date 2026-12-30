// English version: same steps as bottomLeft.js, narration switched to English.
import { code, trace as run } from './bottomLeft.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
