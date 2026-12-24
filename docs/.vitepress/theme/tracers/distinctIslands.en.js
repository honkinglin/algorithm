// English version: same steps as distinctIslands.js, narration switched to English.
import { code, trace as run } from './distinctIslands.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
