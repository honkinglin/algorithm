// (English narration)
// Leetcode 377 · Combination Sum IV
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def combinationSum4(self, nums, target):
        dp = [0] * (target + 1)
        dp[0] = 1
        for i in range(1, target + 1):
            for num in nums:
                if i >= num:
                    dp[i] += dp[i - num]
        return dp[target]
`

export function trace({ nums = [], target = 0 } = {}) {
  if (!nums.length) return only([], 'Please enter at least one number.')
  if (nums.some((x) => x < 1) || new Set(nums).size !== nums.length) return only([], 'The numbers in nums must be positive and distinct.')
  if (!Number.isInteger(target) || target < 1) return only([], 'target must be at least 1.')
  if (target > 12) return only([], 'target is at most 12.')
  const dp = Array(target + 1).fill('')
  dp[0] = 1
  const { steps, snap } = makeRecorder([])
  const T = (marks, notes) => ({ cols: Array.from({ length: target + 1 }, (_, i) => i), rows: [{ label: 'dp', cells: [...dp], marks, notes }] })
  const done = { 0: 'add' }
  snap({ cells: [], table: T(done, {}), vars: [], line: [3, 4], speaker: 'K', say: `dp[i] means “how many combinations sum to i (different orders count as different)”. There is one way to make 0: choose nothing, dp[0] = 1.` })
  for (let i = 1; i <= target; i++) {
    let total = 0
    const marks = { ...done, [i]: 'probe' }
    const notes = {}
    const parts = []
    for (const x of nums) {
      if (i < x) { parts.push(`${x} is too big`); continue }
      marks[i - x] = 'warn'
      notes[i - x] = `last ${x}`
      total += dp[i - x]
      parts.push(`end with ${x}: dp[${i - x}] = ${dp[i - x]}`)
    }
    dp[i] = total
    snap({ cells: [], table: T(marks, notes), vars: [{ name: 'i', value: i }], line: [5, 6, 7, 8], speaker: 'K', mood: 'happy', say: `Sum ${i}: ${parts.join('; ')}. Added up, dp[${i}] = ${total}.` })
    done[i] = 'add'
  }
  snap({ cells: [], table: T({ ...done }, {}), vars: [], line: [9], speaker: 'K', mood: 'happy', say: `dp[${target}] is the answer. Answer = ${dp[target]}.` })
  return steps
}
