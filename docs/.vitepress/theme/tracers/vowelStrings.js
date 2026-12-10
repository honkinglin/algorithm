// Leetcode 2559 · 统计范围内的元音字符串数
// 故事：先给每个单词盖章（首尾都是元音就盖「合格」），再累计「到这里为止盖了几个章」。
// 之后每个查询 [l, r] = pre_sum[r+1] − pre_sum[l]。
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
  if (!ws.length) return only(cells, '请输入至少一个单词，用逗号或空格隔开。')
  const qs = pairUp(queries).slice(0, 4)
  if (!qs.length) return only(cells, '请输入查询，每两个数是一组 l, r，例如 0,2,1,4。')
  if (qs.some(([l, r]) => !(l >= 0 && l <= r && r < ws.length))) return only(cells, `每个查询要满足 0 ≤ l ≤ r ≤ ${ws.length - 1}。`)
  const { steps, snap } = makeRecorder(cells)
  const pre = [0]
  const S = (o) => snap({ vars: [{ name: 'pre_sum', value: show(pre) }], ...o })
  S({ line: [3, 4, 5], say: '准备：pre_sum[i] 表示前 i 个单词里「首尾都是元音」的有几个，第一项是 0。' })
  const marks = {}
  ws.forEach((w, i) => {
    const ok = V.has(w[0]) && V.has(w[w.length - 1])
    pre.push(pre[i] + (ok ? 1 : 0))
    marks[i] = ok ? 'add' : 'drop'
    S({
      line: ok ? [6, 7, 8] : [6, 7, 9, 10], right: i, marks: { ...marks }, speaker: 'R', mood: ok ? 'happy' : 'calm', moodR: ok ? 'happy' : 'calm',
      say: `${w}：首 ${w[0]}、尾 ${w[w.length - 1]}，${ok ? '都是元音，合格，累计 +1' : '不都是元音，累计不变'}，pre_sum[${i + 1}] = ${pre[i + 1]}。`,
    })
  })
  const ans = []
  for (const [l, r] of qs) {
    const v = pre[r + 1] - pre[l]
    ans.push(v)
    S({
      line: [11, 12, 13], window: [l, r], left: l, right: r, marks: { ...marks }, speaker: 'L', mood: 'happy', moodL: 'happy',
      say: `查询 [${l}, ${r}]：pre_sum[${r + 1}] − pre_sum[${l}] = ${pre[r + 1]} − ${pre[l]} = ${v}。`,
    })
  }
  S({ line: 14, marks, say: `所有查询都答完了，答案 = ${show(ans)}。` })
  return steps
}
