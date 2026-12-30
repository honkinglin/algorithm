// English version: same steps as contiguousArray.js, narration switched to English.
import { code, trace as run } from './contiguousArray.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
