// (English narration)
import { only } from './_kit.js'
import { runAnswer } from './_answer.js'
import { withLang } from './_lang.js'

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

function run({ nums = [], maxOperations = 0 } = {}) {
  const cells = nums.map(String)
  if (!nums.length) return only(cells, 'Enter the number of balls in each bag, e.g. 9.')
  if (nums.length > 6 || nums.some((v) => !(v >= 1 && v <= 100))) return only(cells, 'At most 6 bags, each with 1 to 100 balls.')
  if (!(maxOperations >= 1)) return only(cells, 'maxOperations must be at least 1.')
  const M = Math.max(...nums)
  return runAnswer({
    cells, lo: 1, hi: M, mode: 'min', badNote: 'The limit is too strict and needs too many splits, relax it',
    intro: `Setup: the limit on balls per bag (the penalty) ranges from 1 to ${M}. Set ans = ${M} first (no split needed). Each time guess a limit x and count the splits: a bag with a balls needs (a − 1) // x, and the total must be ≤ ${maxOperations}.`,
    probe: (x) => {
      const parts = nums.map((n) => Math.floor((n - 1) / x))
      const total = parts.reduce((a, b) => a + b, 0)
      return { ok: total <= maxOperations, total, calc: `Splits per bag: ${parts.join(' + ')} = ${total}`, cmp: `${total} ${total <= maxOperations ? '≤' : '>'} ${maxOperations}` }
    },
  })
}

export const trace = withLang('en', run)
