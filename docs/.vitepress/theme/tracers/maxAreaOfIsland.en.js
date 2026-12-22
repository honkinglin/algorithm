// English narration: the engine in _grid.js speaks both languages (see _lang.js); this wrapper just switches it to English.
import { trace as zhTrace, code } from './maxAreaOfIsland.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', zhTrace)
