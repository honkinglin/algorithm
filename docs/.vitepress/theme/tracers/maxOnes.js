// Leetcode 485 · 最大连续 1 的个数
// 故事：连着亮灯就计数，遇到灭灯归零，记住最长纪录。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def findMaxConsecutiveOnes(self, nums: List[int]) -> int:
        cur = best = 0
        for v in nums:
            cur = cur + 1 if v == 1 else 0
            best = max(best, cur)
        return best
`

export function trace({ nums = '' } = {}) {
  const a = (Array.isArray(nums) ? nums : String(nums).match(/-?\d+/g) || []).map(Number)
  if (!a.length || a.length > 12 || a.some((v) => v !== 0 && v !== 1)) return only([], T('请输入 1 到 12 个 0 或 1。', 'Enter 1 to 12 values, each 0 or 1.'))
  const { steps, snap } = makeRecorder(a)
  let cur = 0
  let best = 0
  const S = (o) => snap({ cells: a, vars: [{ name: 'cur', value: cur }, { name: 'best', value: best }], ...o })
  S({ line: 3, speaker: 'K', say: T('cur 是当前连续的 1，best 是纪录。', 'cur is the current run of ones, best is the record.') })
  a.forEach((v, i) => {
    cur = v === 1 ? cur + 1 : 0
    const rec = cur > best
    best = Math.max(best, cur)
    S({ line: [5, 6], window: cur ? [i - cur + 1, i] : null, marks: { [i]: v ? 'add' : 'conflict' }, speaker: 'K', mood: rec ? 'happy' : 'calm', say: v ? T(`又一个 1，连续 ${cur} 个${rec ? '，刷新纪录' : ''}。`, `Another 1: run of ${cur}${rec ? ', a new record' : ''}.`) : T('遇到 0，重新数。', 'A zero: start counting again.') })
  })
  S({ line: 7, speaker: 'K', mood: 'happy', say: T(`最长的一段。答案 = ${best}。`, `The longest run. Answer = ${best}.`) })
  return steps
}
