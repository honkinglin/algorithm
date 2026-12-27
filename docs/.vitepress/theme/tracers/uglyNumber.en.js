// English version: same steps as uglyNumber.js, narration switched to English.
import { code, trace as run } from './uglyNumber.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
