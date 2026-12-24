// Leetcode 410 · 分割数组的最大值
// 故事：给每个人定一个上限，看最少要几个人才能分完；上限二分着试。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def splitArray(self, nums: List[int], k: int) -> int:
        def parts(limit):
            count, total = 1, 0
            for x in nums:
                if total + x > limit:
                    count, total = count + 1, 0
                total += x
            return count
        lo, hi = max(nums), sum(nums)
        while lo < hi:
            mid = (lo + hi) // 2
            if parts(mid) <= k:
                hi = mid
            else:
                lo = mid + 1
        return lo
`

export function trace({ nums = [], k = 1 } = {}) {
  if (!nums.length || nums.length > 10 || k < 1 || k > nums.length || nums.some((x) => x < 0)) return only(nums, T('nums 是 1 到 10 个非负整数，k 在 1 到数组长度之间。', 'nums holds 1 to 10 non-negative integers and k is between 1 and its length.'))
  const { steps, snap } = makeRecorder(nums)
  let lo = Math.max(...nums)
  let hi = nums.reduce((a, b) => a + b, 0)
  const S = (o) => snap({ vars: [{ name: 'lo, hi', value: `${lo}, ${hi}` }, { name: 'k', value: k }], ...o })
  S({ line: 10, speaker: 'K', say: T(`答案最小是最大的那个数 ${lo}，最大是总和 ${hi}。`, `The answer is at least the largest number ${lo} and at most the total ${hi}.`) })
  while (lo < hi) {
    const mid = (lo + hi) >> 1
    let count = 1
    let total = 0
    const marks = {}
    nums.forEach((x, i) => {
      if (total + x > mid) { count++; total = 0 }
      total += x
      marks[i] = count % 2 ? 'add' : 'warn'
    })
    const ok = count <= k
    S({ marks, line: ok ? [11, 12, 13, 14] : [11, 12, 15, 16], speaker: 'K', mood: ok ? 'happy' : 'calm', say: ok ? T(`上限 ${mid}：分成 ${count} 段（颜色交替），不超过 ${k}，上限还能再小。`, `Limit ${mid}: ${count} part${count === 1 ? '' : 's'} (alternating colors), within ${k}, so try smaller.`) : T(`上限 ${mid}：要 ${count} 段，超过 ${k}，上限太紧。`, `Limit ${mid}: needs ${count} parts, more than ${k}, so the limit is too tight.`) })
    if (ok) hi = mid
    else lo = mid + 1
  }
  S({ line: 17, speaker: 'K', mood: 'happy', say: T(`能办到的最小上限。答案 = ${lo}。`, `The smallest workable limit. Answer = ${lo}.`) })
  return steps
}
