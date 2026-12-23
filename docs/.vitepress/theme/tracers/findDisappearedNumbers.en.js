// English version: same steps as findDisappearedNumbers.js, narration switched to English.
import { code, trace as run } from './findDisappearedNumbers.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
