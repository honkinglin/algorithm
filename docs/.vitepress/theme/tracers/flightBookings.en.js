// English version: same steps as flightBookings.js, narration switched to English.
import { code, trace as run } from './flightBookings.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
