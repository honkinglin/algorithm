// Leetcode 648 · 单词替换
// 故事：每个单词从第一个字母起往后念，一碰到某个词根就停下，用词根替换。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def replaceWords(self, dictionary: List[str], sentence: str) -> str:
        roots = set(dictionary)
        def shorten(w):
            for i in range(1, len(w) + 1):
                if w[:i] in roots:
                    return w[:i]
            return w
        return ' '.join(map(shorten, sentence.split()))
`

const list = (v) => (Array.isArray(v) ? v : String(v ?? '').split(/[,;，；\s]+/).filter(Boolean))

export function trace({ dictionary = [], sentence = '' } = {}) {
  const D = list(dictionary)
  const W = String(sentence).split(/\s+/).filter(Boolean)
  if (!D.length || D.length > 6 || D.some((w) => !/^[a-z]+$/.test(w)) || !W.length || W.length > 8 || W.some((w) => !/^[a-z]{1,10}$/.test(w))) return only([], T('dictionary 是 1 到 6 个小写词根，sentence 是最多 8 个小写单词。', 'dictionary holds 1 to 6 lowercase roots and sentence up to 8 lowercase words.'))
  const { steps, snap } = makeRecorder(W)
  const roots = new Set(D)
  const out = []
  const S = (i, o) => snap({ right: i, vars: [{ name: 'roots', value: D.join(' ') }, { name: 'result', value: out.join(' ') || '-' }], ...o })
  S(null, { line: 3, speaker: 'K', say: T('把词根放进集合。每个单词从短到长试前缀，最先命中的就是最短词根。', 'Put the roots in a set. Try each word’s prefixes from short to long; the first hit is the shortest root.') })
  W.forEach((w, i) => {
    let hit = null
    for (let k = 1; k <= w.length; k++) if (roots.has(w.slice(0, k))) { hit = w.slice(0, k); break }
    out.push(hit ?? w)
    S(i, { marks: { [i]: hit ? 'add' : 'probe' }, line: hit ? [5, 6, 7] : [5, 8], speaker: 'K', say: hit ? T(`"${w}" 的前缀 "${hit}" 是词根，替换掉。`, `"${w}" starts with the root "${hit}", so replace it.`) : T(`"${w}" 没有任何前缀是词根，保留原样。`, `No prefix of "${w}" is a root, so keep it.`) })
  })
  S(null, { line: 9, speaker: 'K', mood: 'happy', say: T(`拼回句子。答案 = ${out.join(' ')}。`, `Join the sentence. Answer = ${out.join(' ')}.`) })
  return steps
}
