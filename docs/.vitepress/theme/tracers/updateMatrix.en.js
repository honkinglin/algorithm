// English version: same steps as updateMatrix.js, narration switched to English.
import { code, trace as run } from './updateMatrix.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
