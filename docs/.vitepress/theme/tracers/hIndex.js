// Leetcode 274 · H 指数
// 故事：论文按引用从多到少排队，第几位的引用数还不少于名次，h 就能到几。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def hIndex(self, citations: List[int]) -> int:
        citations.sort(reverse=True)
        h = 0
        for i, c in enumerate(citations):
            if c < i + 1:
                break
            h = i + 1
        return h
`

export function trace({ citations = [] } = {}) {
  const A = [...citations]
  if (!A.length || A.length > 10 || A.some((v) => v < 0 || v > 999)) return only([], T('请输入 1 到 10 个引用次数（0 到 999）。', 'Enter 1 to 10 citation counts from 0 to 999.'))
  A.sort((a, b) => b - a)
  const cells = A.map(String)
  const { steps, snap } = makeRecorder(cells)
  let h = 0
  const S = (marks, o) => snap({ cells, marks, vars: [{ name: 'h', value: String(h) }], ...o })
  const kept = () => Object.fromEntries(Array.from({ length: h }, (_, i) => [i, 'add']))
  S({}, { line: [3, 4], speaker: 'K', say: T('先从大到小排序。', 'Sort from largest to smallest first.') })
  for (let i = 0; i < A.length; i++) {
    if (A[i] < i + 1) {
      S({ ...kept(), [i]: 'conflict' }, { line: [6, 7], speaker: 'K', mood: 'surprised', say: T(`第 ${i + 1} 名只被引用 ${A[i]} 次，少于 ${i + 1}，到此为止。`, `Paper ${i + 1} has only ${A[i]} citations, fewer than ${i + 1}, so stop.`) })
      break
    }
    h = i + 1
    S(kept(), { line: [6, 8], speaker: 'K', say: T(`第 ${i + 1} 名被引用 ${A[i]} 次，至少有 ${h} 篇引用不少于 ${h}。`, `Paper ${i + 1} has ${A[i]} citations, so ${h} papers have at least ${h}.`) })
  }
  S(kept(), { line: 9, speaker: 'K', mood: 'happy', say: T(`答案 = ${h}。`, `Answer = ${h}.`) })
  return steps
}
