// English version: same steps as maxCoins.js, narration switched to English.
import { code, trace as run } from './maxCoins.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
