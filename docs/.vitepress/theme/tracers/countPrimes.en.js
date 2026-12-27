// English version: same steps as countPrimes.js, narration switched to English.
import { code, trace as run } from './countPrimes.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
