// Leetcode 1793 · 好子数组的最大分数
// 故事：从第 k 根木板往两边扩水池：每次朝较高的那一边扩，让最矮的木板尽量高。
import { makeRecorder, only, win } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def maximumScore(self, nums: List[int], k: int) -> int:
        n = len(nums)
        l = r = k
        low = best = nums[k]
        while l > 0 or r < n - 1:
            left = nums[l - 1] if l > 0 else 0
            right = nums[r + 1] if r < n - 1 else 0
            if left >= right:
                l -= 1
                low = min(low, left)
            else:
                r += 1
                low = min(low, right)
            best = max(best, low * (r - l + 1))
        return best
`

export function trace({ nums = [], k = 0 } = {}) {
  const n = nums.length
  if (!n || n > 12 || k < 0 || k >= n || nums.some((v) => v < 1)) return only(nums, T('nums 是 1 到 12 个正整数，k 是其中一个下标。', 'nums holds 1 to 12 positive integers and k is one of its indices.'))
  const { steps, snap } = makeRecorder(nums)
  let l = k
  let r = k
  let low = nums[k]
  let best = nums[k]
  const S = (o) => snap({ left: l, right: r, window: win(l, r), vars: [{ name: 'low', value: low }, { name: 'best', value: best }], ...o })
  S({ line: [4, 5], speaker: 'L', say: T(`子数组必须包含下标 ${k}。分数 = 最小值 × 长度。从它自己开始：${nums[k]}。`, `The subarray must contain index ${k}. Score = minimum × length. Start with just that: ${nums[k]}.`) })
  while (l > 0 || r < n - 1) {
    const left = l > 0 ? nums[l - 1] : 0
    const right = r < n - 1 ? nums[r + 1] : 0
    const goLeft = left >= right
    if (goLeft) {
      l--
      low = Math.min(low, left)
    } else {
      r++
      low = Math.min(low, right)
    }
    const score = low * (r - l + 1)
    const rec = score > best
    best = Math.max(best, score)
    S({ line: goLeft ? [9, 10, 11, 15] : [12, 13, 14, 15], speaker: goLeft ? 'L' : 'R', mood: rec ? 'happy' : 'calm', say: T(`${goLeft ? '左' : '右'}边更高，往${goLeft ? '左' : '右'}扩。最小值 ${low} × 长度 ${r - l + 1} = ${score}${rec ? '，新纪录' : ''}。`, `The ${goLeft ? 'left' : 'right'} side is higher, so grow ${goLeft ? 'left' : 'right'}. Minimum ${low} × length ${r - l + 1} = ${score}${rec ? ', a new record' : ''}.`) })
  }
  S({ line: 16, speaker: 'L', mood: 'happy', say: T(`整个数组都包进来了。答案 = ${best}。`, `The window now covers everything. Answer = ${best}.`) })
  return steps
}
