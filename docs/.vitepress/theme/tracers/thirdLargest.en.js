// English version: same steps as thirdLargest.js, narration switched to English.
import { code, trace as run } from './thirdLargest.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
