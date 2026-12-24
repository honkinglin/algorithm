// Leetcode 41 · 缺失的第一个正数
// 故事：对号入座：号码 v 的人坐到第 v 个座位，第一个坐错人的座位就是答案。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def firstMissingPositive(self, nums: List[int]) -> int:
        n = len(nums)
        for i in range(n):
            while 1 <= nums[i] <= n and nums[nums[i] - 1] != nums[i]:
                j = nums[i] - 1
                nums[i], nums[j] = nums[j], nums[i]
        for i in range(n):
            if nums[i] != i + 1:
                return i + 1
        return n + 1
`

export function trace({ nums = [] } = {}) {
  if (!nums.length || nums.length > 8) return only([], T('请输入 1 到 8 个整数。', 'Enter 1 to 8 integers.'))
  const a = [...nums]
  const n = a.length
  const { steps, snap } = makeRecorder([])
  const seats = () => Object.fromEntries(a.map((v, k) => [k, v === k + 1 ? 'add' : null]).filter((e) => e[1]))
  const S = (i, o) => snap({ ...o, cells: [...a], pointers: i === null ? [] : [{ name: 'i', index: i }], marks: { ...seats(), ...(o.marks ?? {}) } })
  S(null, { line: 3, speaker: 'K', say: T(`${n} 个座位，下标 k 的座位留给号码 k+1。绿色表示已经坐对。`, `${n} seats; the seat at index k is for number k+1. Green means correctly seated.`) })
  for (let i = 0; i < n; i++) {
    let moved = false
    while (a[i] >= 1 && a[i] <= n && a[a[i] - 1] !== a[i]) {
      const v = a[i]
      const j = v - 1
      ;[a[i], a[j]] = [a[j], a[i]]
      moved = true
      S(i, { line: [5, 6, 7], speaker: 'K', marks: { [j]: 'add' }, say: T(`${v} 的座位是下标 ${j}，换过去。换回来的是 ${a[i]}。`, `${v} belongs at index ${j}: swap it there. ${a[i]} comes back.`) })
    }
    if (!moved) S(i, { line: [4, 5], speaker: 'K', say: a[i] === i + 1 ? T(`${a[i]} 已经在自己的座位上。`, `${a[i]} is already in its seat.`) : a[i] >= 1 && a[i] <= n ? T(`${a[i]} 的座位上已经有一个 ${a[i]}，不用换。`, `The seat for ${a[i]} already holds a ${a[i]}: leave it.`) : T(`${a[i]} 没有对应的座位（只收 1 到 ${n}），先不管。`, `${a[i]} has no seat (only 1 to ${n}): skip it.`) })
  }
  for (let i = 0; i < n; i++) {
    if (a[i] !== i + 1) {
      S(i, { line: [8, 9, 10], speaker: 'K', mood: 'surprised', marks: { [i]: 'conflict' }, say: T(`再检查一遍：下标 ${i} 应该坐 ${i + 1}，却是 ${a[i]}。答案 = ${i + 1}。`, `Check again: index ${i} should hold ${i + 1} but has ${a[i]}. Answer = ${i + 1}.`) })
      return steps
    }
  }
  S(null, { line: 11, speaker: 'K', mood: 'happy', say: T(`1 到 ${n} 全部坐对，缺的是下一个。答案 = ${n + 1}。`, `1 to ${n} are all seated, so the next one is missing. Answer = ${n + 1}.`) })
  return steps
}
