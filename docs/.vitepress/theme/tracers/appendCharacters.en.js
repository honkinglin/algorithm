// English version: same steps as appendCharacters.js, narration switched to English.
import { code, trace as run } from './appendCharacters.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
