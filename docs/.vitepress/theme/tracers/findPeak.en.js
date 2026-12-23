// (English narration)
import { makeRecorder, only } from './_kit.js'
import { view } from './_bs.js'

export const code = `class Solution:
    def findPeakElement(self, nums: List[int]) -> int:
        left, right = 0, len(nums) - 1
        while left < right:
            mid = (left + right) // 2
            if nums[mid] > nums[mid + 1]:
                right = mid
            else:
                left = mid + 1
        return left
`

export function trace({ nums = [] } = {}) {
  const cells = nums.map(String)
  if (!nums.length) return only(cells, 'Enter at least one number.')
  if (nums.length > 12) return only(cells, 'At most 12 numbers.')
  if (nums.some((v, i) => i && v === nums[i - 1])) return only(cells, 'The problem guarantees adjacent numbers differ, please change them.')
  const n = nums.length
  const { steps, snap } = makeRecorder(cells)
  let left = 0
  let right = n - 1
  const V = (mid = null) => [{ name: 'left', value: left }, { name: 'right', value: right }, ...(mid !== null ? [{ name: 'mid', value: mid }] : [])]
  const S = (o) => snap({ ...view(n, left, right, o.mid ?? null), vars: V(o.mid ?? null), ...o })

  S({ line: 3, say: `Setup: L is at the far left, R at the far right. Outside both ends counts as −∞, so walking uphill always reaches a summit.` })
  while (left < right) {
    const mid = Math.floor((left + right) / 2)
    const v0 = view(n, left, right, mid)
    v0.marks[mid] = 'probe'
    v0.marks[mid + 1] = 'probe'
    if (nums[mid] > nums[mid + 1]) {
      S({
        line: [4, 5, 6, 7], mid, marks: v0.marks, speaker: 'R',
        say: `Standing at index ${mid} (${nums[mid]}), the next cell is ${nums[mid + 1]}: downhill. A summit is here or to the left: right = ${mid} (mid itself may be it, so keep it).`,
      })
      right = mid
    } else {
      S({
        line: [4, 5, 6, 8, 9], mid, marks: v0.marks, speaker: 'L',
        say: `Standing at index ${mid} (${nums[mid]}), the next cell is ${nums[mid + 1]}: uphill. There is surely a summit to the right, and mid is not it: left = ${mid + 1}.`,
      })
      left = mid + 1
    }
  }
  S({
    line: 10, marks: { [left]: 'add' }, speaker: 'N', mood: 'happy',
    say: `L and R stand on the same cell: index ${left}, value ${nums[left]}, a summit. Answer = ${left}.`,
  })
  return steps
}
