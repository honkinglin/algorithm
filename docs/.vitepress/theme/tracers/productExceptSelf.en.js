// (English narration)
// Leetcode 238 · Product of Array Except Self
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def productExceptSelf(self, nums: List[int]) -> List[int]:
        n = len(nums)
        ans = [1] * n
        prefix = 1
        for i in range(n):
            ans[i] *= prefix
            prefix *= nums[i]
        suffix = 1
        for j in range(n - 1, -1, -1):
            ans[j] *= suffix
            suffix *= nums[j]
        return ans
`

const show = (a) => `[${a.map((x) => (x === 0 ? 0 : x)).join(',')}]`

export function trace({ nums = [] } = {}) {
  const cells = nums.map(String)
  if (!nums.length) return only(cells, 'Please enter at least one number.')
  const n = nums.length
  const { steps, snap } = makeRecorder(cells)
  const ans = Array(n).fill(1)
  let pre = 1
  let suf = 1
  const S = (o) => snap({ vars: [{ name: 'prefix', value: pre }, { name: 'suffix', value: suf }, { name: 'ans', value: show(ans) }], ...o })

  snap({ line: [3, 4], say: 'Setup: fill ans with 1. Round one goes left to right collecting the “product on the left”; round two goes right to left and multiplies in the “product on the right”.' })
  const marks = {}
  for (let i = 0; i < n; i++) {
    ans[i] *= pre
    const before = pre
    pre *= nums[i]
    S({
      line: [5, 6, 7, 8], right: i, marks: { ...marks, [i]: 'probe' },
      speaker: 'R', say: `Round one, at ${nums[i]}: ans[${i}] takes the product of everything to its left, ${before}. Then fold ${nums[i]} into prefix: prefix = ${pre}.`,
    })
    marks[i] = 'drop'
  }
  const m2 = {}
  for (let j = n - 1; j >= 0; j--) {
    const before = suf
    ans[j] *= suf
    suf *= nums[j]
    S({
      line: j === n - 1 ? [9, 10, 11, 12] : [10, 11, 12], left: j, marks: { ...m2, [j]: 'probe' },
      speaker: 'L', say: `Round two, at ${nums[j]}: multiply ans[${j}] by the product of everything to its right, ${before}, giving ${ans[j]} (left × right). After folding in ${nums[j]}, suffix = ${suf}.`,
    })
    m2[j] = 'add'
  }
  S({ line: 13, marks: m2, say: `Every position is “left product × right product”. Answer = ${show(ans)}.` })
  return steps
}
