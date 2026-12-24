// English version: same steps as firstMissingPositive.js, narration switched to English.
import { code, trace as run } from './firstMissingPositive.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
