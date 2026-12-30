// English version: same steps as lemonadeChange.js, narration switched to English.
import { code, trace as run } from './lemonadeChange.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
