// Leetcode 581 · 最短无序连续子数组
// 故事：从左看谁比前面的最大值矮，从右看谁比后面的最小值高。
import { makeRecorder, only, win } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def findUnsortedSubarray(self, nums: List[int]) -> int:
        n = len(nums)
        hi, lo = -inf, inf
        l, r = 0, -1
        for i in range(n):
            hi = max(hi, nums[i])
            if nums[i] < hi:
                r = i
            j = n - 1 - i
            lo = min(lo, nums[j])
            if nums[j] > lo:
                l = j
        return r - l + 1
`

export function trace({ nums = [] } = {}) {
  const a = (Array.isArray(nums) ? nums : String(nums).split(',')).map(Number)
  if (!a.length || a.length > 10 || a.some((v) => !Number.isInteger(v))) return only([], T('请输入 1 到 10 个整数。', 'Enter 1 to 10 integers.'))
  const n = a.length
  const { steps, snap } = makeRecorder(a)
  let hi = -Infinity
  let lo = Infinity
  let l = 0
  let r = -1
  const S = (o) => snap({ cells: a, vars: [{ name: 'hi', value: hi === -Infinity ? '-∞' : hi }, { name: 'lo', value: lo === Infinity ? '∞' : lo }, { name: 'l', value: l }, { name: 'r', value: r }], ...o })
  S({ line: [4, 5], speaker: 'K', say: T('一趟里两头同时走：左边来的记最大值，右边来的记最小值。', 'One pass from both ends: the left walker tracks the maximum, the right walker the minimum.') })
  for (let i = 0; i < n; i++) {
    hi = Math.max(hi, a[i])
    const bad1 = a[i] < hi
    if (bad1) r = i
    const j = n - 1 - i
    lo = Math.min(lo, a[j])
    const bad2 = a[j] > lo
    if (bad2) l = j
    S({ marks: { [i]: bad1 ? 'warn' : 'probe', [j]: bad2 ? 'warn' : 'probe' }, line: [7, 8, 10, 11, 12, ...(bad1 ? [9] : []), ...(bad2 ? [13] : [])], speaker: 'K', say: T(`左走到 ${a[i]}：${bad1 ? `比 ${hi} 小，右边界 r = ${i}` : '没问题'}；右走到 ${a[j]}：${bad2 ? `比 ${lo} 大，左边界 l = ${j}` : '没问题'}。`, `From the left at ${a[i]}: ${bad1 ? `below ${hi}, so r = ${i}` : 'fine'}; from the right at ${a[j]}: ${bad2 ? `above ${lo}, so l = ${j}` : 'fine'}.`) })
  }
  const ans = r - l + 1
  S({ window: win(l, r), line: 14, speaker: 'K', mood: 'happy', say: T(`${ans ? '只要排好框里这一段。' : '本来就是有序的。'}答案 = ${ans}。`, `${ans ? 'Sorting just the framed stretch is enough.' : 'Already sorted.'} Answer = ${ans}.`) })
  return steps
}
