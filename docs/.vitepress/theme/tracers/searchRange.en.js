// (English narration)
import { makeRecorder, only } from './_kit.js'
import { view } from './_bs.js'
const checkSorted = (nums, max = 12) => (nums.length > max ? `At most ${max} numbers.` : nums.some((v, i) => i && v < nums[i - 1]) ? 'The array must be sorted in ascending order (binary search needs it).' : null)

export const code = `def lower_bound(nums, target):
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = (left + right) // 2
        if nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return left


class Solution:
    def searchRange(self, nums: List[int], target: int) -> List[int]:
        start = lower_bound(nums, target)
        if start == len(nums) or nums[start] != target:
            return [-1, -1]
        end = lower_bound(nums, target + 1) - 1
        return [start, end]
`

export function trace({ nums = [], target = 0 } = {}) {
  const cells = nums.map(String)
  const bad = checkSorted(nums)
  if (bad) return only(cells, bad)
  const n = nums.length
  const { steps, snap } = makeRecorder(cells)
  let left = 0
  let right = n - 1
  let x = target
  let start = null
  const V = (mid = null) => [
    { name: 'x', value: x }, { name: 'left', value: left }, { name: 'right', value: right },
    ...(mid !== null ? [{ name: 'mid', value: mid }] : []),
    ...(start !== null ? [{ name: 'start', value: start }] : []),
  ]
  const S = (o) => snap({ ...view(n, left, right, o.mid ?? null), vars: V(o.mid ?? null), ...o })

  // 一次 lower_bound：找第一个 >= x 的位置
  function lower(label) {
    left = 0
    right = n - 1
    S({ line: 2, say: `${label}: L is at the far left, R at the far right, find the first position ≥ ${x}.` })
    while (left <= right) {
      const mid = Math.floor((left + right) / 2)
      const v = nums[mid]
      const v0 = view(n, left, right, mid)
      v0.marks[mid] = 'probe'
      if (v < x) {
        S({
          line: [3, 4, 5, 6], mid, marks: v0.marks, speaker: 'L',
          say: `Open index ${mid}: ${v}, below ${x}, neither it nor anything to its left is the target: left = ${mid + 1}.`,
        })
        left = mid + 1
      } else {
        S({
          line: [3, 4, 5, 7, 8], mid, marks: v0.marks, speaker: 'R',
          say: `Open index ${mid}: ${v}, ≥ ${x}. It may be the first one, but there might be more to the left, keep looking: right = ${mid - 1}.`,
        })
        right = mid - 1
      }
    }
    S({
      line: 9, speaker: 'N', mood: 'happy',
      say: `The range is empty, left = ${left}: index ${left} is the first position ≥ ${x}${left === n ? ' (past the end of the array, so there is no such number)' : ''}.`,
    })
    return left
  }

  start = lower(`Pass 1, find the left border`)
  if (start === n || nums[start] !== target) {
    S({
      line: [14, 15], marks: { ...view(n, left, right).marks }, speaker: 'N', mood: 'surprised',
      say: start === n
        ? `start = ${start} is already past the array, there is no ${target}. Answer = [-1,-1].`
        : `start = ${start} holds ${nums[start]}, not ${target}, so there is no ${target}. Answer = [-1,-1].`,
    })
    return steps
  }
  S({ line: [14], marks: { [start]: 'add' }, window: null, speaker: 'R', say: `start = ${start} holds exactly ${target}: the left border is found. Now find the right border.` })
  x = target + 1
  const e = lower(`Pass 2, find the right border (change the target to ${target} + 1 = ${x})`)
  const end = e - 1
  const marks = {}
  for (let i = start; i <= end; i++) marks[i] = 'ext'
  S({
    line: [16, 17], marks, window: null, speaker: 'R', mood: 'happy', moodR: 'happy',
    say: `The first position ≥ ${x} is ${e}; the cell before it, ${end}, is the last ${target}. Answer = [${start},${end}].`,
  })
  return steps
}
