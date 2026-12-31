// Leetcode 413 · 等差数列划分
// 故事：台阶高度差保持一致，每接上一级就多出几段新楼梯。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def numberOfArithmeticSlices(self, nums: List[int]) -> int:
        cur = total = 0
        for i in range(2, len(nums)):
            if nums[i] - nums[i - 1] == nums[i - 1] - nums[i - 2]:
                cur += 1
                total += cur
            else:
                cur = 0
        return total
`

export function trace({ nums = '' } = {}) {
  const a = (Array.isArray(nums) ? nums : String(nums).match(/-?\d+/g) || []).map(Number)
  if (!a.length || a.length > 10) return only([], T('请输入 1 到 10 个整数。', 'Enter 1 to 10 integers.'))
  const { steps, snap } = makeRecorder(a)
  let cur = 0
  let total = 0
  const S = (o) => snap({ cells: a, vars: [{ name: 'cur', value: cur }, { name: 'total', value: total }], ...o })
  S({ line: 3, speaker: 'K', say: T('cur 记以当前数结尾的等差子数组有几个。', 'cur counts the arithmetic slices ending at the current number.') })
  for (let i = 2; i < a.length; i++) {
    const d1 = a[i - 1] - a[i - 2]
    const d2 = a[i] - a[i - 1]
    if (d1 === d2) {
      cur++
      total += cur
      S({ line: [5, 6, 7], window: [i - cur - 1, i], marks: { [i]: 'add' }, speaker: 'K', mood: 'happy', say: T(`差都是 ${d2}，以 ${a[i]} 结尾的有 ${cur} 个。`, `Both gaps are ${d2}: ${cur} slice(s) end at ${a[i]}.`) })
    } else {
      cur = 0
      S({ line: [8, 9], window: [i - 1, i], marks: { [i]: 'conflict' }, speaker: 'K', say: T(`差从 ${d1} 变成 ${d2}，断了，cur 清零。`, `The gap changes from ${d1} to ${d2}: reset cur.`) })
    }
  }
  S({ line: 10, speaker: 'K', mood: 'happy', say: T(`全部加起来。答案 = ${total}。`, `Add them all up. Answer = ${total}.`) })
  return steps
}
