// (English narration)
import { makeRecorder, only } from './_kit.js'
import { view } from './_bs.js'
const checkSorted = (nums, max = 12) => (nums.length > max ? `At most ${max} numbers.` : nums.some((v, i) => i && v < nums[i - 1]) ? 'The array must be sorted in ascending order (binary search needs it).' : null)

export const code = `class Solution:
    def searchInsert(self, nums: List[int], target: int) -> int:
        left, right = 0, len(nums) - 1
        while left <= right:
            mid = (left + right) // 2
            if nums[mid] == target:
                return mid
            elif nums[mid] < target:
                left = mid + 1
            else:
                right = mid - 1
        return left
`

export function trace({ nums = [], target = 0 } = {}) {
  const cells = nums.map(String)
  if (!nums.length) return only(cells, 'Enter at least one number (sorted ascending).')
  const bad = checkSorted(nums)
  if (bad) return only(cells, bad)
  const n = nums.length
  const { steps, snap } = makeRecorder(cells)
  let left = 0
  let right = n - 1
  const V = (mid = null) => [{ name: 'target', value: target }, { name: 'left', value: left }, { name: 'right', value: right }, ...(mid !== null ? [{ name: 'mid', value: mid }] : [])]
  const S = (o) => snap({ ...view(n, left, right, o.mid ?? null), vars: V(o.mid ?? null), ...o })

  S({ line: 3, say: `Setup: put ${target} on the shelf (or find it). L is at the far left, R at the far right, the whole array is a candidate.` })
  while (left <= right) {
    const mid = Math.floor((left + right) / 2)
    const v = nums[mid]
    const v0 = view(n, left, right, mid)
    if (v === target) {
      v0.marks[mid] = 'add'
      S({
        line: [4, 5, 6, 7], mid, marks: v0.marks, speaker: 'R', mood: 'happy', moodR: 'happy',
        say: `Open the middle: index ${mid} holds ${v}, exactly ${target}: already there, at position ${mid}. Answer = ${mid}.`,
      })
      return steps
    }
    v0.marks[mid] = 'probe'
    if (v < target) {
      S({
        line: [4, 5, 6, 8, 9], mid, marks: v0.marks, speaker: 'L',
        say: `Open the middle: index ${mid} holds ${v}, smaller than ${target}. ${target} goes after it: left = ${mid + 1}.`,
      })
      left = mid + 1
    } else {
      S({
        line: [4, 5, 6, 8, 10, 11], mid, marks: v0.marks, speaker: 'R',
        say: `Open the middle: index ${mid} holds ${v}, bigger than ${target}. ${target} goes before it: right = ${mid - 1}.`,
      })
      right = mid - 1
    }
  }
  S({
    line: 12, speaker: 'N', mood: 'happy',
    say: `The range is empty: left = ${left}, right = ${right}. Everything left of left is smaller than ${target}, left itself (and everything after) is bigger, so ${target} goes at index ${left}. Answer = ${left}.`,
  })
  return steps
}
