// English version: same steps as cheapestFlights.js, narration switched to English.
import { code, trace as run } from './cheapestFlights.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
