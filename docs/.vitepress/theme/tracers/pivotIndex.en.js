// (English narration)
// Leetcode 724 · Find Pivot Index
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def pivotIndex(self, nums: List[int]) -> int:
        total = sum(nums)
        left_sum = 0
        for i, num in enumerate(nums):
            if left_sum == total - num - left_sum:
                return i
            left_sum += num
        return -1
`

export function trace({ nums = [] } = {}) {
  const cells = nums.map(String)
  if (!nums.length) return only(cells, 'Please enter at least one number.')
  const { steps, snap } = makeRecorder(cells)
  const total = nums.reduce((a, b) => a + b, 0)
  let left = 0
  const S = (o) => snap({ vars: [{ name: 'total', value: total }, { name: 'left_sum', value: left }, ...(o.right != null ? [{ name: 'right_sum', value: total - nums[o.right] - left }] : [])], ...o })
  S({ line: [3, 4], say: `Setup: weigh everything first, total = ${total}. left_sum starts at 0.` })
  for (let i = 0; i < nums.length; i++) {
    const right = total - nums[i] - left
    const marks = {}
    for (let j = 0; j < i; j++) marks[j] = 'add'
    for (let j = i + 1; j < nums.length; j++) marks[j] = 'warn'
    marks[i] = 'probe'
    if (left === right) {
      S({
        line: [5, 6, 7], right: i, marks, speaker: 'R', mood: 'happy', moodR: 'happy',
        say: `Pivot at index ${i}: left ${left}, right ${total} − ${nums[i]} − ${left} = ${right}. Equal weight, balanced!`,
      })
      S({ line: 7, marks, right: i, say: `The leftmost pivot index is ${i}. Answer = ${i}.` })
      return steps
    }
    S({
      line: [5, 6, 8], right: i, marks, speaker: 'R',
      say: `Pivot at index ${i}: left ${left}, right ${total} − ${nums[i]} − ${left} = ${right}; ${left < right ? 'the right is heavier' : 'the left is heavier'}, so not balanced. Move ${nums[i]} to the left side.`,
    })
    left += nums[i]
  }
  S({ line: 9, say: 'Every position was tried and none balances. Answer = -1.' })
  return steps
}
