// Leetcode 1760 · 袋子里最少数目的球
// 故事：二分答案（每个袋子的球数上限 x）。上限越大，需要的拆分次数越少。
// 一个有 a 个球的袋子，想让每个袋子都 ≤ x，要拆 (a - 1) // x 次。
import { only } from './_kit.js'
import { runAnswer } from './_answer.js'

export const code = `class Solution:
    def minimumSize(self, nums: List[int], maxOperations: int) -> int:
        left, right = 1, max(nums)
        ans = right
        while left <= right:
            mid = (left + right) // 2
            operations = 0
            for num in nums:
                operations += (num - 1) // mid
            if operations <= maxOperations:
                ans = mid
                right = mid - 1
            else:
                left = mid + 1
        return ans
`

export function trace({ nums = [], maxOperations = 0 } = {}) {
  const cells = nums.map(String)
  if (!nums.length) return only(cells, '请输入每个袋子里的球数，例如 9。')
  if (nums.length > 6 || nums.some((v) => !(v >= 1 && v <= 100))) return only(cells, '最多 6 个袋子，每个 1 到 100 个球。')
  if (!(maxOperations >= 1)) return only(cells, 'maxOperations 至少是 1。')
  const M = Math.max(...nums)
  return runAnswer({
    cells, lo: 1, hi: M, mode: 'min', badNote: '上限定得太严，要拆的次数太多，放宽一点',
    intro: `准备：袋子里球数上限（开销）的范围是 1 到 ${M}。先把 ans 设为 ${M}（一次都不用拆）。每次猜一个上限 x，算要拆几次：一个袋子有 a 个球要拆 (a − 1) // x 次，总次数要 ≤ ${maxOperations}。`,
    probe: (x) => {
      const parts = nums.map((n) => Math.floor((n - 1) / x))
      const total = parts.reduce((a, b) => a + b, 0)
      return { ok: total <= maxOperations, total, calc: `每个袋子要拆 ${parts.join(' + ')} = ${total} 次`, cmp: `${total} ${total <= maxOperations ? '≤' : '>'} ${maxOperations}` }
    },
  })
}
