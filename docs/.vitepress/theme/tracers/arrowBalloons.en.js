// English version: same steps as arrowBalloons.js, narration switched to English.
import { code, trace as run } from './arrowBalloons.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
