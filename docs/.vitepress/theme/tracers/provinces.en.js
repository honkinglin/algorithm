// English version: same steps as provinces.js, narration switched to English.
import { code, trace as run } from './provinces.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
