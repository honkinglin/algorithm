// English version: same steps as meetingScheduler.js, narration switched to English.
import { code, trace as run } from './meetingScheduler.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
