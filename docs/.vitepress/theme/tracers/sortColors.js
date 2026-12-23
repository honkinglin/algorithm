// Leetcode 75 · 颜色分类
// 故事：分拣传送带上的球：红的扔到最左，蓝的扔到最右，白的留在中间。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def sortColors(self, nums: List[int]) -> None:
        l, i, r = 0, 0, len(nums) - 1
        while i <= r:
            if nums[i] == 0:
                nums[l], nums[i] = nums[i], nums[l]
                l += 1
                i += 1
            elif nums[i] == 2:
                nums[i], nums[r] = nums[r], nums[i]
                r -= 1
            else:
                i += 1
`

export function trace({ nums = [] } = {}) {
  if (!nums.length || nums.length > 10 || nums.some((v) => v < 0 || v > 2)) return only([], T('请输入 1 到 10 个数字，只能是 0、1、2。', 'Enter 1 to 10 numbers, each 0, 1 or 2.'))
  const a = [...nums]
  const { steps, snap } = makeRecorder([])
  let l = 0
  let i = 0
  let r = a.length - 1
  const S = (o) => snap({ cells: a.map(String), pointers: [{ name: 'L', index: l }, { name: 'i', index: i }, ...(r >= 0 ? [{ name: 'R', index: r }] : [])], ...o })
  S({ line: 3, speaker: 'K', say: T('L 左边全是 0，R 右边全是 2，i 负责检查还没分好的球。', 'Everything left of L is 0, everything right of R is 2, and i inspects the unsorted ones.') })
  while (i <= r) {
    const v = a[i]
    if (v === 0) {
      ;[a[l], a[i]] = [a[i], a[l]]
      S({ line: [5, 6, 7, 8], speaker: 'K', marks: { [l]: 'add' }, say: T('是 0：换到左边区域的末尾，L 和 i 都前进。', 'A 0: swap it to the end of the left zone, then advance both L and i.') })
      l++
      i++
    } else if (v === 2) {
      ;[a[i], a[r]] = [a[r], a[i]]
      S({ line: [9, 10, 11], speaker: 'K', marks: { [r]: 'warn' }, say: T('是 2：换到右边。换回来的球还没看过，所以 i 不动。', 'A 2: swap it to the right. The ball that comes back is unchecked, so i stays put.') })
      r--
    } else {
      S({ line: [12, 13], speaker: 'K', marks: { [i]: 'probe' }, say: T('是 1：它本来就该在中间，直接走过。', 'A 1: it belongs in the middle, so just move on.') })
      i++
    }
  }
  S({ line: 4, speaker: 'K', mood: 'happy', say: T(`i 越过了 R，全部分好。答案 = [${a.join(',')}]。`, `i has passed R, so everything is sorted. Answer = [${a.join(',')}].`) })
  return steps
}
