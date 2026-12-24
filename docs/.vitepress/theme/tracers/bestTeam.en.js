// English version: same steps as bestTeam.js, narration switched to English.
import { code, trace as run } from './bestTeam.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
