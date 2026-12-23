// (English narration)
import { only } from './_kit.js'
import { runAnswer } from './_answer.js'
import { withLang } from './_lang.js'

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

function run({ nums = [], threshold = 0 } = {}) {
  const cells = nums.map(String)
  if (!nums.length) return only(cells, 'Enter at least one positive integer.')
  if (nums.length > 6 || nums.some((v) => !(v >= 1 && v <= 100))) return only(cells, 'At most 6 numbers, each from 1 to 100.')
  if (!(threshold >= nums.length)) return only(cells, `threshold must be at least the count of numbers, ${nums.length} (each division gives at least 1).`)
  const M = Math.max(...nums)
  return runAnswer({
    cells, lo: 1, hi: M, mode: 'min', badNote: 'The divisor is too small and the sum too big, use a larger divisor',
    intro: `Setup: divisors range from 1 to ${M} (any bigger one still rounds every quotient up to 1). Set ans = ${M} first, which surely works. Each time guess a divisor and check whether the sum of rounded-up quotients is ≤ ${threshold}.`,
    probe: (x) => {
      const parts = nums.map((n) => Math.ceil(n / x))
      const total = parts.reduce((a, b) => a + b, 0)
      return { ok: total <= threshold, total, calc: `Each number divided by ${x} and rounded up: ${parts.join(' + ')} = ${total}`, cmp: `${total} ${total <= threshold ? '≤' : '>'} ${threshold}` }
    },
  })
}

export const trace = withLang('en', run)
