// Leetcode 162 · 寻找峰值
// 故事：爬山。站在 mid，看一眼右边一格：往上走，右边一定有山顶；往下走，山顶在自己或左边。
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
  if (!nums.length) return only(cells, '请输入至少一个数字。')
  if (nums.length > 12) return only(cells, '最多 12 个数字。')
  if (nums.some((v, i) => i && v === nums[i - 1])) return only(cells, '题目保证相邻两个数不相等，请改一下。')
  const n = nums.length
  const { steps, snap } = makeRecorder(cells)
  let left = 0
  let right = n - 1
  const V = (mid = null) => [{ name: 'left', value: left }, { name: 'right', value: right }, ...(mid !== null ? [{ name: 'mid', value: mid }] : [])]
  const S = (o) => snap({ ...view(n, left, right, o.mid ?? null), vars: V(o.mid ?? null), ...o })

  S({ line: 3, say: `准备：小L在最左边，小R在最右边。数组两端外面都当作 −∞，所以只要一路往上走，一定能走到一个山顶。` })
  while (left < right) {
    const mid = Math.floor((left + right) / 2)
    const v0 = view(n, left, right, mid)
    v0.marks[mid] = 'probe'
    v0.marks[mid + 1] = 'probe'
    if (nums[mid] > nums[mid + 1]) {
      S({
        line: [4, 5, 6, 7], mid, marks: v0.marks, speaker: 'R',
        say: `站在下标 ${mid}（${nums[mid]}），右边一格是 ${nums[mid + 1]}，在下坡。山顶在这里或者左边：right = ${mid}（mid 自己还可能是山顶，不能扔）。`,
      })
      right = mid
    } else {
      S({
        line: [4, 5, 6, 8, 9], mid, marks: v0.marks, speaker: 'L',
        say: `站在下标 ${mid}（${nums[mid]}），右边一格是 ${nums[mid + 1]}，在上坡。右边一定有山顶，mid 自己肯定不是：left = ${mid + 1}。`,
      })
      left = mid + 1
    }
  }
  S({
    line: 10, marks: { [left]: 'add' }, speaker: 'N', mood: 'happy',
    say: `小L和小R站到了同一格：下标 ${left}，值 ${nums[left]}，它就是一个山顶。答案 = ${left}。`,
  })
  return steps
}
