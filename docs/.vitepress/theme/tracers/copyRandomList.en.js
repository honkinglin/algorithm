// English version: same steps as copyRandomList.js, narration switched to English.
import { code, trace as run } from './copyRandomList.js'
import { withLang } from './_lang.js'

export { code }
export const trace = withLang('en', run)
