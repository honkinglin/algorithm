// Leetcode 525 · 连续数组
// 故事：遇 1 上一级、遇 0 下一级，回到同一高度的两点之间正好一半一半。
import { makeRecorder, only, win } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def findMaxLength(self, nums: List[int]) -> int:
        first = {0: -1}
        bal = best = 0
        for i, v in enumerate(nums):
            bal += 1 if v else -1
            if bal in first:
                best = max(best, i - first[bal])
            else:
                first[bal] = i
        return best
`

export function trace({ nums = [] } = {}) {
  const a = (Array.isArray(nums) ? nums : String(nums).split(',')).map(Number)
  if (!a.length || a.length > 12 || a.some((v) => v !== 0 && v !== 1)) return only([], T('请输入 1 到 12 个 0 或 1。', 'Enter 1 to 12 values, each 0 or 1.'))
  const { steps, snap } = makeRecorder(a)
  const first = new Map([[0, -1]])
  let bal = 0
  let best = 0
  const S = (o) => snap({ cells: a, vars: [{ name: 'first', value: [...first].map(([k, v]) => `${k}→${v}`).join('  ') }, { name: 'bal', value: bal }, { name: 'best', value: best }], ...o })
  S({ line: [3, 4], speaker: 'K', say: T('1 记 +1，0 记 -1。两个位置的和相同，中间的 0 和 1 就一样多。', 'Count 1 as +1 and 0 as -1. Equal running sums mean equally many 0s and 1s in between.') })
  for (let i = 0; i < a.length; i++) {
    bal += a[i] ? 1 : -1
    if (first.has(bal)) {
      const j = first.get(bal)
      const rec = i - j > best
      best = Math.max(best, i - j)
      S({ window: win(j + 1, i), marks: { [i]: 'add' }, line: [6, 7, 8], speaker: 'K', mood: rec ? 'happy' : 'calm', say: T(`和 ${bal} 在下标 ${j} 出现过，这一段长 ${i - j}${rec ? '，刷新纪录' : ''}。`, `Sum ${bal} was first seen at index ${j}: this stretch has length ${i - j}${rec ? ', a new record' : ''}.`) })
    } else {
      first.set(bal, i)
      S({ marks: { [i]: 'probe' }, line: [6, 9, 10], speaker: 'K', say: T(`和 ${bal} 第一次出现，记下下标 ${i}。`, `Sum ${bal} appears for the first time: remember index ${i}.`) })
    }
  }
  S({ line: 11, speaker: 'K', mood: 'happy', say: T(`最长的均衡子数组长度。答案 = ${best}。`, `The longest balanced subarray. Answer = ${best}.`) })
  return steps
}
