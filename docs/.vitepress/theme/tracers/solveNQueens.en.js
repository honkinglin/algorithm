// English version: same steps as solveNQueens.js, narration switched to English.
import { code, trace as run } from './solveNQueens.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
