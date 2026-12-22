// (English narration)
// Leetcode 198 · House Robber
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def rob(self, nums: List[int]) -> int:
        n = len(nums)
        if n == 1:
            return nums[0]
        f = [0] * n
        f[0] = nums[0]
        f[1] = max(nums[0], nums[1])
        for i in range(2, n):
            f[i] = max(f[i - 1], f[i - 2] + nums[i])
        return f[n - 1]
`

export function trace({ nums = [] } = {}) {
  if (!nums.length) return only([], 'Please enter at least one number (the money in each house).')
  if (nums.length > 12) return only([], 'At most 12 houses.')
  const n = nums.length
  const { steps, snap } = makeRecorder([])
  if (n === 1) {
    snap({ cells: [], table: { rows: [{ label: 'nums', cells: [...nums], marks: { 0: 'add' } }] }, vars: [], line: [4, 5], speaker: 'K', mood: 'happy', say: `There is only one house, so of course rob it. Answer = ${nums[0]}.` })
    return steps
  }
  const f = Array(n).fill('')
  const T = (fm, nm, notes) => ({ rows: [{ label: 'money nums', cells: [...nums], marks: nm }, { label: 'best f', cells: [...f], marks: fm, notes }] })
  f[0] = nums[0]
  f[1] = Math.max(nums[0], nums[1])
  snap({ cells: [], table: T({ 0: 'add', 1: 'add' }, {}), vars: [], line: [6, 7, 8], speaker: 'K', say: `f[i] means “the most we can steal from the first i+1 houses”. With house 0 only, we rob it: f[0] = ${nums[0]}. The first two cannot both be robbed, so take the richer one: f[1] = max(${nums[0]}, ${nums[1]}) = ${f[1]}.` })
  const done = { 0: 'add', 1: 'add' }
  for (let i = 2; i < n; i++) {
    const skip = f[i - 1]
    const take = f[i - 2] + nums[i]
    f[i] = Math.max(skip, take)
    snap({ cells: [], table: T({ ...done, [i]: 'probe', [i - 1]: 'warn', [i - 2]: 'warn' }, { [i]: 'probe' }, { [i - 1]: 'skip me', [i - 2]: 'rob me' }), vars: [{ name: 'i', value: i }], line: [9, 10], speaker: 'K', mood: 'happy', say: `At house ${i} (money ${nums[i]}): skip it and the best stays f[${i - 1}] = ${skip}; rob it and the previous one is off limits, giving f[${i - 2}] + ${nums[i]} = ${f[i - 2]} + ${nums[i]} = ${take}. Take the larger: f[${i}] = ${f[i]}.` })
    done[i] = 'add'
  }
  snap({ cells: [], table: T({ ...done }, {}), vars: [], line: [11], speaker: 'K', mood: 'happy', say: `After the last house, f[${n - 1}] is the answer. Answer = ${f[n - 1]}.` })
  return steps
}
