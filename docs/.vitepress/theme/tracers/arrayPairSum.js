// Leetcode 561 · 数组拆分
// 故事：排好队两两结对，每对只算矮的那个，让高个子少浪费。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def arrayPairSum(self, nums: List[int]) -> int:
        nums.sort()
        total = 0
        for i in range(0, len(nums), 2):
            total += nums[i]
        return total
`

export function trace({ nums = '' } = {}) {
  const a = (Array.isArray(nums) ? nums : String(nums).match(/-?\d+/g) || []).map(Number)
  if (!a.length || a.length > 10 || a.length % 2) return only([], T('请输入偶数个整数，最多 10 个。', 'Enter an even number of integers, at most 10.'))
  a.sort((x, y) => x - y)
  const { steps, snap } = makeRecorder(a)
  let total = 0
  const marks = {}
  const S = (o) => snap({ cells: a, marks: { ...marks }, vars: [{ name: 'total', value: total }], ...o })
  S({ line: [3, 4], speaker: 'K', say: T('先从小到大排好，相邻两个结一对。', 'Sort ascending and pair up neighbors.') })
  for (let i = 0; i < a.length; i += 2) {
    total += a[i]
    marks[i] = 'add'
    marks[i + 1] = 'drop'
    S({ line: [5, 6], window: [i, i + 1], speaker: 'K', say: T(`(${a[i]}, ${a[i + 1]}) 取较小的 ${a[i]}。`, `(${a[i]}, ${a[i + 1]}): take the smaller, ${a[i]}.`) })
  }
  S({ line: 7, speaker: 'K', mood: 'happy', say: T(`最大的最小值之和。答案 = ${total}。`, `The largest possible sum of minimums. Answer = ${total}.`) })
  return steps
}
