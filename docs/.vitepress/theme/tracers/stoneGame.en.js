// English version: same steps as stoneGame.js, narration switched to English.
import { code, trace as run } from './stoneGame.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
