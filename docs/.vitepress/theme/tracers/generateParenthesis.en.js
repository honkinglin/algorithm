// English narration: this tracer speaks both languages via T() (see _lang.js); this wrapper just switches it to English.
import { trace as zhTrace, code } from './generateParenthesis.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', zhTrace)
