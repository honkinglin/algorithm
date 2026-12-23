// English version: same steps as merge.js, narration switched to English.
import { code, trace as run } from './merge.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
