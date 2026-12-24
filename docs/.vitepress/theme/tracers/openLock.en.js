// English version: same steps as openLock.js, narration switched to English.
import { code, trace as run } from './openLock.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
