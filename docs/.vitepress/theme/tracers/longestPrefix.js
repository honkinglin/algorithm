// Leetcode 14 · 最长公共前缀
// 故事：几队人按列对暗号，第一列全对上才看下一列。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def longestCommonPrefix(self, strs: List[str]) -> str:
        first = strs[0]
        for i, c in enumerate(first):
            for s in strs[1:]:
                if i == len(s) or s[i] != c:
                    return first[:i]
        return first
`

export function trace({ strs = '' } = {}) {
  const A = Array.isArray(strs) ? strs.map(String) : String(strs).split(/[,，;；]/).map((s) => s.trim())
  if (A.length > 5 || A.some((s) => s.length > 8)) return only([], T('最多 5 个单词，每个最多 8 个字母（逗号分开）。', 'At most 5 words of up to 8 letters, comma separated.'))
  const { steps, snap } = makeRecorder([])
  const W = Math.max(1, ...A.map((s) => s.length))
  const S = (marks, o) => snap({ cells: [], table: { cols: Array.from({ length: W }, (_, i) => i), rows: A.map((s, r) => ({ label: String(r), cells: Array.from({ length: W }, (_, i) => s[i] ?? '·'), marks: marks(r) })) }, ...o })
  const done = (n) => Object.fromEntries(Array.from({ length: n }, (_, i) => [i, 'add']))
  const show = (s) => s || '""'
  S(() => ({}), { line: [3], speaker: 'K', say: T('拿第一个单词当标尺，一列一列往右对。', 'Use the first word as the ruler and compare column by column.') })
  const first = A[0]
  for (let i = 0; i < first.length; i++) {
    const c = first[i]
    const bad = A.findIndex((s, r) => r > 0 && s[i] !== c)
    if (bad > 0) {
      S((r) => ({ ...done(i), ...(r === bad ? { [i]: 'conflict' } : r === 0 ? { [i]: 'probe' } : {}) }), { line: [6, 7], speaker: 'K', mood: 'surprised', say: T(`第 ${i} 列应该是 ${c}，第 ${bad} 个单词${i >= A[bad].length ? '已经到头了' : '对不上'}，停。答案 = ${show(first.slice(0, i))}。`, `Column ${i} should be ${c}, but word ${bad} ${i >= A[bad].length ? 'has ended' : 'differs'}, so stop. Answer = ${show(first.slice(0, i))}.`) })
      return steps
    }
    S(() => done(i + 1), { line: [4, 5, 6], speaker: 'K', say: T(`第 ${i} 列全是 ${c}，前缀延长一位。`, `Column ${i} is all ${c}, so the prefix grows by one.`) })
  }
  S(() => done(first.length), { line: 8, speaker: 'K', mood: 'happy', say: T(`标尺用完了，整个第一个单词都是公共前缀。答案 = ${show(first)}。`, `The ruler is used up: the whole first word is shared. Answer = ${show(first)}.`) })
  return steps
}
