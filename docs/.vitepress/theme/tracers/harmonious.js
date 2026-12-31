// Leetcode 594 · 最长和谐子序列
// 故事：只能请相差 1 的两种身高，看哪一组人最多。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def findLHS(self, nums: List[int]) -> int:
        count = Counter(nums)
        best = 0
        for x in count:
            if x + 1 in count:
                best = max(best, count[x] + count[x + 1])
        return best
`

export function trace({ nums = '' } = {}) {
  const a = (Array.isArray(nums) ? nums : String(nums).match(/-?\d+/g) || []).map(Number)
  if (!a.length || a.length > 12) return only([], T('请输入 1 到 12 个整数。', 'Enter 1 to 12 integers.'))
  const count = new Map()
  a.forEach((v) => count.set(v, (count.get(v) || 0) + 1))
  const { steps, snap } = makeRecorder(a)
  let best = 0
  const tally = [...count].map(([k, v]) => `${k}×${v}`).join('  ')
  const S = (o) => snap({ cells: a, vars: [{ name: 'count', value: tally }, { name: 'best', value: best }], ...o })
  S({ line: [3, 4], speaker: 'K', say: T('先数每个值出现几次。', 'Count how often each value appears.') })
  for (const [x, c] of count) {
    const marks = {}
    a.forEach((v, i) => { if (v === x) marks[i] = 'probe'; else if (v === x + 1) marks[i] = 'add' })
    if (count.has(x + 1)) {
      const len = c + count.get(x + 1)
      const rec = len > best
      best = Math.max(best, len)
      S({ line: [5, 6, 7], marks, speaker: 'K', mood: rec ? 'happy' : 'calm', say: T(`${x} 和 ${x + 1} 一共 ${len} 个${rec ? '，刷新纪录' : ''}。`, `${x} and ${x + 1} make ${len}${rec ? ', a new record' : ''}.`) })
    } else S({ line: [5, 6], marks, speaker: 'K', say: T(`没有 ${x + 1}，${x} 凑不成和谐的一组。`, `There is no ${x + 1}, so ${x} cannot form a group.`) })
  }
  S({ line: 8, speaker: 'K', mood: 'happy', say: T(`最长的和谐子序列。答案 = ${best}。`, `The longest harmonious subsequence. Answer = ${best}.`) })
  return steps
}
