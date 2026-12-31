// Leetcode 495 · 提莫攻击
// 故事：中毒时间重叠的部分只能算一次。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def findPoisonedDuration(self, timeSeries: List[int], duration: int) -> int:
        total = duration
        for i in range(1, len(timeSeries)):
            total += min(duration, timeSeries[i] - timeSeries[i - 1])
        return total
`

export function trace({ timeSeries = '', duration = 2 } = {}) {
  const a = (Array.isArray(timeSeries) ? timeSeries : String(timeSeries).match(/\d+/g) || []).map(Number)
  const d = Number(duration)
  if (!a.length || a.length > 8 || !Number.isInteger(d) || d < 1 || d > 5 || a.some((v, i) => v > 15 || (i && v < a[i - 1]))) return only([], T('攻击时间 1 到 8 个（不超过 15，不递减），持续时间 1 到 5。', 'Give 1 to 8 non-decreasing attack times up to 15, and a duration from 1 to 5.'))
  const end = a[a.length - 1] + d
  const cells = Array.from({ length: end }, (_, i) => String(i))
  const { steps, snap } = makeRecorder(cells)
  let total = d
  const marks = {}
  const poison = (t) => { for (let s = t; s < t + d; s++) marks[s] = 'add' }
  const S = (o) => snap({ cells, marks: { ...marks }, vars: [{ name: 'total', value: total }], ...o })
  poison(a[0])
  S({ line: 3, window: [a[0], a[0] + d - 1], speaker: 'K', say: T(`格子是第几秒。第 ${a[0]} 秒被打中，中毒 ${d} 秒。`, `Each box is a second. Hit at second ${a[0]}: poisoned for ${d} seconds.`) })
  for (let i = 1; i < a.length; i++) {
    const gap = a[i] - a[i - 1]
    const add = Math.min(d, gap)
    total += add
    poison(a[i])
    S({ line: [4, 5], window: [a[i], a[i] + d - 1], speaker: 'K', say: gap < d ? T(`第 ${a[i]} 秒又中招，上次还没结束，只多出 ${add} 秒。`, `Hit again at ${a[i]} before the last one ended: only ${add} more second(s).`) : T(`第 ${a[i]} 秒中招，上次已经结束，多出完整的 ${add} 秒。`, `Hit at ${a[i]} after the last one ended: a full ${add} more.`) })
  }
  S({ line: 6, speaker: 'K', mood: 'happy', say: T(`中毒总时间。答案 = ${total}。`, `Total poisoned time. Answer = ${total}.`) })
  return steps
}
