// English version: same steps as buildFromInPost.js, narration switched to English.
import { code, trace as run } from './buildFromInPost.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
