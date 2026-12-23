// Leetcode 153 · 寻找旋转排序数组中的最小值
// 故事：和最右边比一比，就知道断崖在哪一侧。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'
import { view } from './_bs.js'

export const code = `class Solution:
    def findMin(self, nums: List[int]) -> int:
        left, right = 0, len(nums) - 1
        while left < right:
            mid = (left + right) // 2
            if nums[mid] > nums[right]:
                left = mid + 1
            else:
                right = mid
        return nums[left]
`

export function trace({ nums = [] } = {}) {
  const cells = nums.map(String)
  if (!nums.length || nums.length > 12) return only(cells.slice(0, 12), T('请输入 1 到 12 个数字。', 'Enter 1 to 12 numbers.'))
  const drops = nums.filter((v, i) => v >= nums[(i + 1) % nums.length]).length
  if (new Set(nums).size !== nums.length || (nums.length > 1 && drops !== 1)) return only(cells, T('nums 要是一个互不相同的升序数组旋转得到的，例如 3,4,5,1,2。', 'nums must be a rotated ascending array of distinct values, for example 3,4,5,1,2.'))
  const { steps, snap } = makeRecorder(cells)
  let left = 0
  let right = nums.length - 1
  const S = (mid, extra, o) => { const v = view(nums.length, left, right, mid); snap({ ...v, marks: { ...v.marks, ...extra }, ...o }) }
  S(null, {}, { line: [3, 4], speaker: 'K', say: T('旋转后的数组是两段上坡，最小值在第二段的开头。小L、小R 圈住整个数组。', 'A rotated array is two uphill runs, and the minimum starts the second one. L and R enclose the whole array.') })
  while (left < right) {
    const mid = (left + right) >> 1
    const big = nums[mid] > nums[right]
    S(mid, { [mid]: 'probe', [right]: 'warn' }, { line: big ? [5, 6, 7] : [5, 6, 9], speaker: 'K', say: big ? T(`中点 ${nums[mid]} 比右端 ${nums[right]} 大，断崖在中点右边，最小值一定在右侧。`, `The middle ${nums[mid]} exceeds the right end ${nums[right]}, so the drop is to its right and so is the minimum.`) : T(`中点 ${nums[mid]} 不比右端 ${nums[right]} 大，这一段是上坡，最小值在中点或它左边。`, `The middle ${nums[mid]} does not exceed the right end ${nums[right]}, so this stretch is uphill: the minimum is here or to the left.`) })
    if (big) left = mid + 1
    else right = mid
  }
  S(null, { [left]: 'add' }, { line: 10, speaker: 'K', mood: 'happy', say: T(`范围只剩一个数。答案 = ${nums[left]}。`, `Only one number is left. Answer = ${nums[left]}.`) })
  return steps
}
