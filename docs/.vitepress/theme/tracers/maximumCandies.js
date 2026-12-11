// Leetcode 2226 · 每个小孩最多能分到多少糖果
// 故事：二分答案（每个小孩分 x 颗），这次求「最大」。x 越大，能分出的份数越少。
import { only } from './_kit.js'
import { runAnswer } from './_answer.js'

export const code = `class Solution:
    def maximumCandies(self, candies: List[int], k: int) -> int:
        left, right = 1, max(candies)
        ans = 0
        while left <= right:
            mid = (left + right) // 2
            count = 0
            for c in candies:
                count += c // mid
            if count >= k:
                ans = mid
                left = mid + 1
            else:
                right = mid - 1
        return ans
`

export function trace({ candies = [], k = 0 } = {}) {
  const cells = candies.map(String)
  if (!candies.length) return only(cells, '请输入每堆糖果的数量，例如 5,8,6。')
  if (candies.length > 6 || candies.some((v) => !(v >= 1 && v <= 100))) return only(cells, '最多 6 堆，每堆 1 到 100 颗。')
  if (!(k >= 1 && k <= 1000)) return only(cells, 'k 请填 1 到 1000。')
  const M = Math.max(...candies)
  return runAnswer({
    cells, lo: 1, hi: M, mode: 'max', ans0: 0, badNote: '每人分得太多，分不够 k 个孩子，要少分一点',
    intro: `准备：每个孩子分 x 颗，x 的范围是 1 到 ${M}。ans 先设为 0（可能一个孩子都分不到）。每次猜一个 x，一堆 c 颗能分出 c // x 份，总份数要 ≥ ${k}。这次要找最大的 x。`,
    probe: (x) => {
      const parts = candies.map((c) => Math.floor(c / x))
      const total = parts.reduce((a, b) => a + b, 0)
      return { ok: total >= k, total, calc: `各堆能分出 ${parts.join(' + ')} = ${total} 份`, cmp: `${total} ${total >= k ? '≥' : '<'} ${k}` }
    },
  })
}
