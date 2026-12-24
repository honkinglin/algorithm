// English version: same steps as textEditor.js, narration switched to English.
import { code, trace as run } from './textEditor.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
