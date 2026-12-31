// Leetcode 154 · 寻找旋转排序数组中的最小值 II
// 故事：和右端比高低，分不清时就让右端少一个。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def findMin(self, nums: List[int]) -> int:
        l, r = 0, len(nums) - 1
        while l < r:
            mid = (l + r) // 2
            if nums[mid] > nums[r]:
                l = mid + 1
            elif nums[mid] < nums[r]:
                r = mid
            else:
                r -= 1
        return nums[l]
`

export function trace({ nums = '' } = {}) {
  const a = (Array.isArray(nums) ? nums : String(nums).match(/-?\d+/g) || []).map(Number)
  const sorted = [...a].sort((x, y) => x - y)
  const rotated = a.some((_, k) => a.every((v, i) => sorted[(i + k) % a.length] === v))
  if (!a.length || a.length > 10 || !rotated) return only([], T('请输入 1 到 10 个数，是升序数组旋转得到的（可重复）。', 'Enter 1 to 10 numbers: a rotated ascending array, duplicates allowed.'))
  const { steps, snap } = makeRecorder(a)
  let l = 0
  let r = a.length - 1
  const S = (o) => snap({ cells: a, left: l, right: r, window: [l, r], ...o })
  S({ line: 3, speaker: 'K', say: T('最小值一定在小L 和小R 之间。', 'The minimum always lies between L and R.') })
  while (l < r) {
    const mid = (l + r) >> 1
    const vars = [{ name: 'mid', value: mid }]
    if (a[mid] > a[r]) {
      S({ line: [6, 7], marks: { [mid]: 'probe' }, vars, speaker: 'L', say: T(`${a[mid]} 大于右端 ${a[r]}，最小值在右边。`, `${a[mid]} is above the right end ${a[r]}: the minimum is to the right.`) })
      l = mid + 1
    } else if (a[mid] < a[r]) {
      S({ line: [8, 9], marks: { [mid]: 'probe' }, vars, speaker: 'R', say: T(`${a[mid]} 小于右端 ${a[r]}，最小值在 mid 或左边。`, `${a[mid]} is below the right end ${a[r]}: the minimum is at mid or left of it.`) })
      r = mid
    } else {
      S({ line: [10, 11], marks: { [mid]: 'probe', [r]: 'drop' }, vars, speaker: 'K', say: T(`和右端一样都是 ${a[r]}，看不出方向，丢掉右端。`, `Same as the right end, ${a[r]}: no clue, so drop the right end.`) })
      r--
    }
  }
  S({ line: 12, marks: { [l]: 'add' }, speaker: 'K', mood: 'happy', say: T(`两人相遇。答案 = ${a[l]}。`, `They meet. Answer = ${a[l]}.`) })
  return steps
}
