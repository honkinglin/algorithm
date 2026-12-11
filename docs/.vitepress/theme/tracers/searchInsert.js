// Leetcode 35 · 搜索插入位置
// 故事：书架插书。找不到时，小L最后停的那格，就是新书该插进去的位置。
import { makeRecorder, only } from './_kit.js'
import { view, checkSorted } from './_bs.js'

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
  if (!nums.length) return only(cells, '请输入至少一个数字（从小到大排好序）。')
  const bad = checkSorted(nums)
  if (bad) return only(cells, bad)
  const n = nums.length
  const { steps, snap } = makeRecorder(cells)
  let left = 0
  let right = n - 1
  const V = (mid = null) => [{ name: 'target', value: target }, { name: 'left', value: left }, { name: 'right', value: right }, ...(mid !== null ? [{ name: 'mid', value: mid }] : [])]
  const S = (o) => snap({ ...view(n, left, right, o.mid ?? null), vars: V(o.mid ?? null), ...o })

  S({ line: 3, say: `准备：要把 ${target} 放进书架（或找到它）。小L在最左边，小R在最右边，整个数组都是候选。` })
  while (left <= right) {
    const mid = Math.floor((left + right) / 2)
    const v = nums[mid]
    const v0 = view(n, left, right, mid)
    if (v === target) {
      v0.marks[mid] = 'add'
      S({
        line: [4, 5, 6, 7], mid, marks: v0.marks, speaker: 'R', mood: 'happy', moodR: 'happy',
        say: `翻开正中间：下标 ${mid}，是 ${v}，正好等于 ${target}，已经有了，位置就是 ${mid}。答案 = ${mid}。`,
      })
      return steps
    }
    v0.marks[mid] = 'probe'
    if (v < target) {
      S({
        line: [4, 5, 6, 8, 9], mid, marks: v0.marks, speaker: 'L',
        say: `翻开正中间：下标 ${mid}，是 ${v}，比 ${target} 小。${target} 要排在它后面：left = ${mid + 1}。`,
      })
      left = mid + 1
    } else {
      S({
        line: [4, 5, 6, 8, 10, 11], mid, marks: v0.marks, speaker: 'R',
        say: `翻开正中间：下标 ${mid}，是 ${v}，比 ${target} 大。${target} 要排在它前面：right = ${mid - 1}。`,
      })
      right = mid - 1
    }
  }
  S({
    line: 12, speaker: 'N', mood: 'happy',
    say: `区间空了：left = ${left}，right = ${right}。left 左边的数都比 ${target} 小，left 自己（和右边）都比它大，所以 ${target} 该插在下标 ${left}。答案 = ${left}。`,
  })
  return steps
}
