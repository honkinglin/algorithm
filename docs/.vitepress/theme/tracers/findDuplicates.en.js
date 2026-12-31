// English version: same steps as findDuplicates.js, narration switched to English.
import { code, trace as run } from './findDuplicates.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
