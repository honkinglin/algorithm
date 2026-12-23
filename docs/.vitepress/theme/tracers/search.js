// Leetcode 33 · 搜索旋转排序数组
// 故事：被切开换了位置的有序书架。中点两边总有一边是整齐的，只问整齐的那一边。
import { makeRecorder, win, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def search(self, nums: List[int], target: int) -> int:
        left, right = 0, len(nums) - 1
        while left <= right:
            mid = (left + right) // 2
            if nums[mid] == target:
                return mid
            if nums[left] <= nums[mid]:
                if nums[left] <= target < nums[mid]:
                    right = mid - 1
                else:
                    left = mid + 1
            else:
                if nums[mid] < target <= nums[right]:
                    left = mid + 1
                else:
                    right = mid - 1
        return -1
`

export function trace({ nums = [], target = 0 } = {}) {
  const cells = nums.map(String)
  if (!nums.length) return only(cells, T('请输入至少一个数字。', 'Enter at least one number.'))
  const drops = nums.filter((v, i) => v >= nums[(i + 1) % nums.length]).length
  if (new Set(nums).size !== nums.length || (nums.length > 1 && drops !== 1)) return only(cells, T('nums 要是一个互不相同的升序数组旋转得到的，例如 4,5,6,7,0,1,2。', 'nums must be a rotated ascending array of distinct values, for example 4,5,6,7,0,1,2.'))
  const { steps, snap } = makeRecorder(cells)
  let left = 0
  let right = nums.length - 1
  const vars = (mid) => [{ name: 'target', value: target }, { name: 'left', value: left }, { name: 'right', value: right }, { name: 'mid', value: mid ?? '—' }]
  const view = (mid, marks = {}) => {
    const m = {}
    nums.forEach((_, i) => { if (i < left || i > right) m[i] = 'drop' })
    return { left: left <= right ? left : null, right: left <= right ? right : null, window: win(left, right), marks: { ...m, ...marks }, vars: vars(mid) }
  }
  snap({ ...view(), line: [3, 4], speaker: 'K', say: T(`在旋转过的有序数组里找 ${target}。小L、小R 圈住整个数组。`, `Find ${target} in a rotated sorted array. L and R enclose the whole array.`) })
  while (left <= right) {
    const mid = (left + right) >> 1
    if (nums[mid] === target) {
      snap({ ...view(mid, { [mid]: 'add' }), line: [5, 6, 7], speaker: 'K', mood: 'happy', say: T(`中点是下标 ${mid}，值 ${nums[mid]}，正是要找的。答案 = ${mid}。`, `The middle is index ${mid} with value ${nums[mid]}, exactly the target. Answer = ${mid}.`) })
      return steps
    }
    const lefty = nums[left] <= nums[mid]
    const inside = lefty ? nums[left] <= target && target < nums[mid] : nums[mid] < target && target <= nums[right]
    const range = lefty ? `${nums[left]}...${nums[mid]}` : `${nums[mid]}...${nums[right]}`
    const goLeft = lefty ? inside : !inside
    const half = Object.fromEntries(Array.from({ length: (lefty ? mid - left : right - mid) + 1 }, (_, k) => [(lefty ? left : mid) + k, 'ext']))
    snap({ ...view(mid, { ...half, [mid]: 'probe' }), line: lefty ? [5, 8, 9] : [5, 13, 14], speaker: 'K', say: T(`中点 ${nums[mid]} 不是目标。${lefty ? '左' : '右'}半边 ${range} 是整齐递增的（虚线）。${target} ${inside ? '在' : '不在'}这个范围里，所以往${goLeft ? '左' : '右'}找。`, `The middle ${nums[mid]} is not it. The ${lefty ? 'left' : 'right'} half ${range} is in order (dashed). ${target} is ${inside ? 'inside' : 'not inside'} that range, so search ${goLeft ? 'left' : 'right'}.`) })
    if (goLeft) right = mid - 1
    else left = mid + 1
  }
  snap({ ...view(), line: 18, speaker: 'K', mood: 'surprised', say: T(`范围空了，数组里没有 ${target}。答案 = -1。`, `The range is empty, ${target} is not in the array. Answer = -1.`) })
  return steps
}
