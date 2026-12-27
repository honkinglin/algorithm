// English version: same steps as itinerary.js, narration switched to English.
import { code, trace as run } from './itinerary.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
