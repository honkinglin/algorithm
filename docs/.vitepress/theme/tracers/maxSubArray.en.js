// (English narration)
// Leetcode 53 · Maximum Subarray
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def maxSubArray(self, nums: List[int]) -> int:
        curr = best = nums[0]
        for x in nums[1:]:
            curr = max(x, curr + x)
            best = max(best, curr)
        return best
`

export function trace({ nums = [] } = {}) {
  if (!nums.length) return only([], 'Please enter at least one number.')
  if (nums.length > 12) return only([], 'At most 12 numbers.')
  const n = nums.length
  const { steps, snap } = makeRecorder([])
  const curr = Array(n).fill('')
  let cur = nums[0]
  let best = nums[0]
  let s = 0
  let bs = 0
  let be = 0
  curr[0] = cur
  const T = (i) => {
    const nm = {}
    for (let k = bs; k <= be; k++) nm[k] = 'add'
    const cm = {}
    for (let k = 0; k < n; k++) if (curr[k] !== '') cm[k] = 'add'
    if (i !== null) { cm[i] = 'probe'; nm[i] = nm[i] || 'probe' }
    return { rows: [{ label: 'nums', cells: [...nums], marks: nm }, { label: 'best sum ending here curr', cells: [...curr], marks: cm }] }
  }
  const vars = () => [{ name: 'curr', value: cur }, { name: 'best', value: best }]
  snap({ cells: [], table: T(0), vars: vars(), line: [3], speaker: 'K', say: `curr is “the largest sum of a subarray ending at the current number”, and best is the largest sum seen so far. The first number ${nums[0]} can only stand alone: curr = best = ${nums[0]}.` })
  for (let i = 1; i < n; i++) {
    const x = nums[i]
    const join = cur + x
    const restart = x > join
    const old = cur
    cur = Math.max(x, join)
    if (restart) s = i
    curr[i] = cur
    let say = `At ${x}: appending to what came before gives ${old} + ${x} = ${join}, starting alone gives ${x}. ${restart ? `The ${old} carried over is negative, only a burden, so drop it and restart from ${x}.` : `The ${old} carried over is not negative, so continuing is at least as good.`} curr = ${cur}.`
    if (cur > best) {
      best = cur
      bs = s
      be = i
      say += ` That beats best, so update best = ${best}.`
    } else say += ` It does not beat best (${best}).`
    snap({ cells: [], table: T(i), vars: vars(), line: [4, 5, 6], speaker: 'K', mood: restart ? 'surprised' : 'happy', say })
  }
  snap({ cells: [], table: T(null), vars: vars(), line: [7], speaker: 'K', mood: 'happy', say: `All done: the largest subarray sum is ${best} (the green segment). Answer = ${best}.` })
  return steps
}
