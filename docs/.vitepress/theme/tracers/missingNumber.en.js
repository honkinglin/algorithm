// English version: same steps as missingNumber.js, narration switched to English.
import { code, trace as run } from './missingNumber.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
