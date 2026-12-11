// Leetcode 704 · 二分查找
// 故事：猜数字游戏。小L守着左边、小R守着右边，每次翻开正中间一格，
// 比大小之后，有一半的格子直接扔掉。
import { makeRecorder, only } from './_kit.js'
import { view, checkSorted } from './_bs.js'

export const code = `class Solution:
    def search(self, nums: List[int], target: int) -> int:
        left, right = 0, len(nums) - 1
        while left <= right:
            mid = (left + right) // 2
            if nums[mid] == target:
                return mid
            elif nums[mid] < target:
                left = mid + 1
            else:
                right = mid - 1
        return -1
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

  S({ line: 3, say: `准备：要找 ${target}。小L站在最左边（left = 0），小R站在最右边（right = ${right}），整个数组都是候选。` })
  while (left <= right) {
    const mid = Math.floor((left + right) / 2)
    const v = nums[mid]
    const v0 = view(n, left, right, mid)
    if (v === target) {
      v0.marks[mid] = 'add'
      S({
        line: [4, 5, 6, 7], mid, marks: v0.marks, speaker: 'R', mood: 'happy', moodR: 'happy',
        say: `翻开正中间：下标 ${mid}，是 ${v}，正好等于 ${target}，找到了！答案 = ${mid}。`,
      })
      return steps
    }
    v0.marks[mid] = 'probe'
    if (v < target) {
      S({
        line: [4, 5, 6, 8, 9], mid, marks: v0.marks, speaker: 'L',
        say: `翻开正中间：下标 ${mid}，是 ${v}，比 ${target} 小。它和它左边的都更小，全部扔掉：left = ${mid} + 1 = ${mid + 1}。`,
      })
      left = mid + 1
    } else {
      S({
        line: [4, 5, 6, 8, 10, 11], mid, marks: v0.marks, speaker: 'R',
        say: `翻开正中间：下标 ${mid}，是 ${v}，比 ${target} 大。它和它右边的都更大，全部扔掉：right = ${mid} − 1 = ${mid - 1}。`,
      })
      right = mid - 1
    }
  }
  S({ line: 12, speaker: 'N', mood: 'surprised', say: `left = ${left} 超过了 right = ${right}，候选区间空了，说明数组里没有 ${target}，答案 = -1。` })
  return steps
}
