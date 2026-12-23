// (English narration)
import { makeRecorder, only } from './_kit.js'
import {  } from './_bs.js'
const checkSorted = (nums, max = 12) => (nums.length > max ? `At most ${max} numbers.` : nums.some((v, i) => i && v < nums[i - 1]) ? 'The array must be sorted in ascending order (binary search needs it).' : null)

export const code = `class Solution:
    def maximumCount(self, nums: List[int]) -> int:
        def lower_bound(nums, target):
            left, right = 0, len(nums)
            while left < right:
                mid = (left + right) // 2
                if nums[mid] < target:
                    left = mid + 1
                else:
                    right = mid
            return left

        neg_count = lower_bound(nums, 0)
        pos_count = len(nums) - lower_bound(nums, 1)
        return max(neg_count, pos_count)
`

export function trace({ nums = [] } = {}) {
  const cells = nums.map(String)
  if (!nums.length) return only(cells, 'Enter at least one number (sorted ascending).')
  const bad = checkSorted(nums)
  if (bad) return only(cells, bad)
  const n = nums.length
  const { steps, snap } = makeRecorder(cells)
  let neg = null
  let pos = null
  let left = 0
  let right = n
  const V = (target, mid = null) => [
    { name: 'target', value: target }, { name: 'left', value: left }, { name: 'right', value: right },
    ...(mid !== null ? [{ name: 'mid', value: mid }] : []),
    ...(neg !== null ? [{ name: 'neg_count', value: neg }] : []),
    ...(pos !== null ? [{ name: 'pos_count', value: pos }] : []),
  ]
  const marksOf = () => { const m = {}; for (let i = 0; i < n; i++) if (i < left || i >= right) m[i] = 'drop'; return m }
  const S = (target, o = {}) => snap({
    left, right, marks: marksOf(), window: right > left ? [left, right - 1] : null, vars: V(target, o.mid ?? null),
    pointers: [{ name: 'L', index: left }, { name: 'R', index: right }, ...(o.mid != null ? [{ name: 'M', index: o.mid }] : [])],
    ...o,
  })

  const search = (target, head, tail) => {
    left = 0
    right = n
    S(target, { line: head, speaker: 'N', say: target === 0 ? 'First find the first border between "debts" and "savings": the first position ≥ 0. L is at the far left, R at the far right (note: the right bound is n, a half-open range).' : 'Now find the second border: the first position ≥ 1, that is the first positive number. The range is the whole array again.' })
    while (left < right) {
      const mid = Math.floor((left + right) / 2)
      const m = marksOf()
      m[mid] = 'probe'
      if (nums[mid] < target) {
        S(target, { mid, marks: m, line: [5, 6, 7, 8], speaker: 'L', say: `Open index ${mid}: ${nums[mid]}, below ${target}, the border is still to its right: left = ${mid + 1}.` })
        left = mid + 1
      } else {
        S(target, { mid, marks: m, line: [5, 6, 7, 9, 10], speaker: 'R', say: `Open index ${mid}: ${nums[mid]}, already ≥ ${target}, the border is here or to the left: right = ${mid}.` })
        right = mid
      }
    }
    return left
  }

  neg = search(0, [13, 3, 4], 13)
  S(0, { line: [5, 11, 13], speaker: 'N', mood: 'happy', say: `L and R meet at index ${left}: the ${left} numbers before it are all below 0. So neg_count = ${neg}.` })
  const p = search(1, [14, 3, 4], 14)
  pos = n - p
  S(1, { line: [5, 11, 14], speaker: 'N', mood: 'happy', say: `This time they meet at index ${p}: everything from there to the end is positive, ${n} - ${p} = ${pos} numbers. pos_count = ${pos}.` })
  const m = {}
  for (let i = 0; i < n; i++) if (nums[i] < 0) m[i] = 'warn'; else if (nums[i] > 0) m[i] = 'add'
  const ans = Math.max(neg, pos)
  snap({
    marks: m, vars: V(1), line: 15, speaker: 'N', mood: 'happy',
    say: `${neg} negative(s), ${pos} positive(s) (0 counts for neither). Take the larger. Answer = ${ans}.`,
  })
  return steps
}
