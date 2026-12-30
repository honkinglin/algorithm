// English version: same steps as partitionList.js, narration switched to English.
import { code, trace as run } from './partitionList.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
