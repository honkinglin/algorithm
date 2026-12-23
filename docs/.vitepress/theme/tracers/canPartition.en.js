// English version: same steps as canPartition.js, narration switched to English.
import { code, trace as run } from './canPartition.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
