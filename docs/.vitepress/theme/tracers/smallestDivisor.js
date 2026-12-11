// Leetcode 1283 · 使结果不超过阈值的最小除数
// 故事：二分答案（除数）。除数越大，每个数除完（向上取整）的和越小。
import { only } from './_kit.js'
import { runAnswer } from './_answer.js'

export const code = `class Solution:
    def smallestDivisor(self, nums: List[int], threshold: int) -> int:
        left, right = 1, max(nums)
        ans = right
        while left <= right:
            mid = (left + right) // 2
            total = 0
            for num in nums:
                total += (num + mid - 1) // mid
            if total <= threshold:
                ans = mid
                right = mid - 1
            else:
                left = mid + 1
        return ans
`

export function trace({ nums = [], threshold = 0 } = {}) {
  const cells = nums.map(String)
  if (!nums.length) return only(cells, '请输入至少一个正整数。')
  if (nums.length > 6 || nums.some((v) => !(v >= 1 && v <= 100))) return only(cells, '最多 6 个数，每个 1 到 100。')
  if (!(threshold >= nums.length)) return only(cells, `threshold 至少要等于数字个数 ${nums.length}（每个数除完至少是 1）。`)
  const M = Math.max(...nums)
  return runAnswer({
    cells, lo: 1, hi: M, mode: 'min', badNote: '除数太小，和太大了，要换更大的除数',
    intro: `准备：除数范围是 1 到 ${M}（除数再大，每个数向上取整也都是 1）。先把 ans 设为 ${M}，它一定满足。每次猜一个除数，看「各数向上取整的和」是否 ≤ ${threshold}。`,
    probe: (x) => {
      const parts = nums.map((n) => Math.ceil(n / x))
      const total = parts.reduce((a, b) => a + b, 0)
      return { ok: total <= threshold, total, calc: `每个数除以 ${x} 向上取整：${parts.join(' + ')} = ${total}`, cmp: `${total} ${total <= threshold ? '≤' : '>'} ${threshold}` }
    },
  })
}
