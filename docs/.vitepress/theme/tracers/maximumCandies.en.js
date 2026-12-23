// (English narration)
import { only } from './_kit.js'
import { runAnswer } from './_answer.js'
import { withLang } from './_lang.js'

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

function run({ candies = [], k = 0 } = {}) {
  const cells = candies.map(String)
  if (!candies.length) return only(cells, 'Enter the size of each pile of candies, e.g. 5,8,6.')
  if (candies.length > 6 || candies.some((v) => !(v >= 1 && v <= 100))) return only(cells, 'At most 6 piles, each with 1 to 100 candies.')
  if (!(k >= 1 && k <= 1000)) return only(cells, 'k must be from 1 to 1000.')
  const M = Math.max(...candies)
  return runAnswer({
    cells, lo: 1, hi: M, mode: 'max', ans0: 0, badNote: 'Each share is too big to serve k children, give less',
    intro: `Setup: each child gets x candies, x from 1 to ${M}. ans starts at 0 (maybe nobody can get any). Each time guess x: a pile of c gives c // x shares, and the total must be ≥ ${k}. This time we want the largest x.`,
    probe: (x) => {
      const parts = candies.map((c) => Math.floor(c / x))
      const total = parts.reduce((a, b) => a + b, 0)
      return { ok: total >= k, total, calc: `Shares per pile: ${parts.join(' + ')} = ${total}`, cmp: `${total} ${total >= k ? '≥' : '<'} ${k}` }
    },
  })
}

export const trace = withLang('en', run)
