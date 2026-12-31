// English version: same steps as hammingWeight.js, narration switched to English.
import { code, trace as run } from './hammingWeight.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
