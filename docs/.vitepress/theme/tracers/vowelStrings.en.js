// (English narration)
// Leetcode 2559 · Count Vowel Strings in Ranges
import { makeRecorder, only } from './_kit.js'
import { pairUp } from './rangeSum.js'

export const code = `class Solution:
    def vowelStrings(self, words: List[str], queries: List[List[int]]) -> List[int]:
        vowels = {'a', 'e', 'i', 'o', 'u'}
        n = len(words)
        pre_sum = [0] * (n + 1)
        for i in range(n):
            if words[i][0] in vowels and words[i][-1] in vowels:
                pre_sum[i + 1] = pre_sum[i] + 1
            else:
                pre_sum[i + 1] = pre_sum[i]
        result = []
        for l, r in queries:
            result.append(pre_sum[r + 1] - pre_sum[l])
        return result
`

const V = new Set('aeiou')
const show = (a) => `[${a.join(',')}]`

export function trace({ words = [], queries = [] } = {}) {
  const ws = Array.isArray(words) ? words : String(words).split(/[\s,，]+/).filter(Boolean)
  const cells = ws
  if (!ws.length) return only(cells, 'Please enter at least one word, separated by commas or spaces.')
  const qs = pairUp(queries).slice(0, 4)
  if (!qs.length) return only(cells, 'Please enter queries, two numbers per group (l, r), e.g. 0,2,1,4.')
  if (qs.some(([l, r]) => !(l >= 0 && l <= r && r < ws.length))) return only(cells, `Every query needs 0 ≤ l ≤ r ≤ ${ws.length - 1}.`)
  const { steps, snap } = makeRecorder(cells)
  const pre = [0]
  const S = (o) => snap({ vars: [{ name: 'pre_sum', value: show(pre) }], ...o })
  S({ line: [3, 4, 5], say: 'Setup: pre_sum[i] is how many of the first i words “start and end with a vowel”; the first entry is 0.' })
  const marks = {}
  ws.forEach((w, i) => {
    const ok = V.has(w[0]) && V.has(w[w.length - 1])
    pre.push(pre[i] + (ok ? 1 : 0))
    marks[i] = ok ? 'add' : 'drop'
    S({
      line: ok ? [6, 7, 8] : [6, 7, 9, 10], right: i, marks: { ...marks }, speaker: 'R', mood: ok ? 'happy' : 'calm', moodR: ok ? 'happy' : 'calm',
      say: `${w}: first ${w[0]}, last ${w[w.length - 1]}, ${ok ? 'both vowels, so it counts and the total goes up by 1' : 'not both vowels, so the total stays'}: pre_sum[${i + 1}] = ${pre[i + 1]}.`,
    })
  })
  const ans = []
  for (const [l, r] of qs) {
    const v = pre[r + 1] - pre[l]
    ans.push(v)
    S({
      line: [11, 12, 13], window: [l, r], left: l, right: r, marks: { ...marks }, speaker: 'L', mood: 'happy', moodL: 'happy',
      say: `Query [${l}, ${r}]: pre_sum[${r + 1}] − pre_sum[${l}] = ${pre[r + 1]} − ${pre[l]} = ${v}.`,
    })
  }
  S({ line: 14, marks, say: `All queries are answered. Answer = ${show(ans)}.` })
  return steps
}
