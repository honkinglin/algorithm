// English version: same steps as parseBoolExpr.js, narration switched to English.
import { code, trace as run } from './parseBoolExpr.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
