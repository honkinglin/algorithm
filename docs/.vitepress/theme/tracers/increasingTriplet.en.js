// Leetcode 334 · Increasing Triplet Subsequence (English narration)
// Story: two thresholds, first and second, keep getting lower. Any later number above second completes the triplet.
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def increasingTriplet(self, nums: List[int]) -> bool:
        first = second = float('inf')
        for num in nums:
            if num <= first:
                first = num
            elif num <= second:
                second = num
            else:
                return True
        return False
`

export function trace({ nums = [] } = {}) {
  if (!nums.length) return only([], 'Please enter at least one number.')
  const cells = nums.map(String)
  const { steps, snap } = makeRecorder(cells)
  let first = Infinity
  let second = Infinity
  let fi = -1
  let si = -1
  const show = (x) => (x === Infinity ? '∞' : x)
  const S = (i, o) => {
    const marks = {}
    if (fi >= 0) marks[fi] = 'warn'
    if (si >= 0) marks[si] = 'add'
    if (i !== null && marks[i] === undefined) marks[i] = 'probe'
    return snap({ marks, right: i, vars: [{ name: 'first', value: show(first) }, { name: 'second', value: show(second) }], ...o })
  }
  S(null, { line: [3], speaker: 'K', say: 'We need three numbers that keep growing. No indices needed, just two thresholds: first is the smallest number seen so far, second is the smallest number that already has a smaller one before it. Both start at infinity.' })
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i]
    if (x <= first) {
      const had = second !== Infinity
      first = x
      fi = i
      S(i, { line: [5, 6], speaker: 'K', say: `${x} ≤ first, so switch to a lower start: first = ${x}.${had ? ` second stays: a smaller number already came before it (earlier in the array), so any later number bigger than second (${second}) is enough.` : ''}` })
    } else if (x <= second) {
      second = x
      si = i
      S(i, { line: [5, 7, 8], speaker: 'K', say: `${x} is bigger than first (${first}) but not bigger than second, so we found a lower "second number": second = ${x}. Now we have ${first} < ${x}, and only the third is missing.` })
    } else {
      S(i, { line: [5, 7, 9, 10], speaker: 'K', mood: 'happy', say: `${x} is bigger than second (${second})! We have first < second < ${x}, a rising triplet. Answer = true.` })
      return steps
    }
  }
  S(null, { line: [11], speaker: 'K', say: 'Scanned the whole array, no rising triplet. Answer = false.' })
  return steps
}
