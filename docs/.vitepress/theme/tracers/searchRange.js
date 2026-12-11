// Leetcode 34 · 在排序数组中查找元素的第一个和最后一个位置
// 故事：二分只会找「第一个 ≥ x 的位置」。找两次：
// 第一个 ≥ target 的位置 = 左边界；第一个 ≥ target+1 的位置再减 1 = 右边界。
import { makeRecorder, only } from './_kit.js'
import { view, checkSorted } from './_bs.js'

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
    S({ line: 2, say: `${label}：小L在最左边，小R在最右边，找「第一个 ≥ ${x} 的位置」。` })
    while (left <= right) {
      const mid = Math.floor((left + right) / 2)
      const v = nums[mid]
      const v0 = view(n, left, right, mid)
      v0.marks[mid] = 'probe'
      if (v < x) {
        S({
          line: [3, 4, 5, 6], mid, marks: v0.marks, speaker: 'L',
          say: `翻开下标 ${mid}，是 ${v}，比 ${x} 小，它和它左边都不是答案：left = ${mid + 1}。`,
        })
        left = mid + 1
      } else {
        S({
          line: [3, 4, 5, 7, 8], mid, marks: v0.marks, speaker: 'R',
          say: `翻开下标 ${mid}，是 ${v}，≥ ${x}。它可能就是第一个，但左边也许还有，继续往左找：right = ${mid - 1}。`,
        })
        right = mid - 1
      }
    }
    S({
      line: 9, speaker: 'N', mood: 'happy',
      say: `区间空了，left = ${left}：下标 ${left} 就是第一个 ≥ ${x} 的位置${left === n ? '（越过了数组末尾，说明没有这样的数）' : ''}。`,
    })
    return left
  }

  start = lower(`第一次，找左边界`)
  if (start === n || nums[start] !== target) {
    S({
      line: [14, 15], marks: { ...view(n, left, right).marks }, speaker: 'N', mood: 'surprised',
      say: start === n
        ? `start = ${start}，已经越出数组，数组里没有 ${target}。答案 = [-1,-1]。`
        : `start = ${start}，那一格是 ${nums[start]}，不是 ${target}，数组里没有 ${target}。答案 = [-1,-1]。`,
    })
    return steps
  }
  S({ line: [14], marks: { [start]: 'add' }, window: null, speaker: 'R', say: `start = ${start}，那一格正是 ${target}，左边界找到了。接着找右边界。` })
  x = target + 1
  const e = lower(`第二次，找右边界（把目标换成 ${target} + 1 = ${x}）`)
  const end = e - 1
  const marks = {}
  for (let i = start; i <= end; i++) marks[i] = 'ext'
  S({
    line: [16, 17], marks, window: null, speaker: 'R', mood: 'happy', moodR: 'happy',
    say: `第一个 ≥ ${x} 的位置是 ${e}，它前面一格 ${end} 就是最后一个 ${target}。答案 = [${start},${end}]。`,
  })
  return steps
}
