// English version: same steps as assignCookies.js, narration switched to English.
import { code, trace as run } from './assignCookies.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
