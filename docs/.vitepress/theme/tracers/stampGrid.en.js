// English version: same steps as stampGrid.js, narration switched to English.
import { code, trace as run } from './stampGrid.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
