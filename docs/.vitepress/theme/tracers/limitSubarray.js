// Leetcode 1438 · 绝对差不超过限制的最长连续子数组
// 故事：队伍里最高和最矮的差不能超过 limit：用两个队列分别盯住最高和最矮。
import { makeRecorder, only, win } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def longestSubarray(self, nums: List[int], limit: int) -> int:
        hi, lo = deque(), deque()
        l = best = 0
        for r, x in enumerate(nums):
            while hi and nums[hi[-1]] <= x:
                hi.pop()
            while lo and nums[lo[-1]] >= x:
                lo.pop()
            hi.append(r)
            lo.append(r)
            while nums[hi[0]] - nums[lo[0]] > limit:
                l += 1
                if hi[0] < l:
                    hi.popleft()
                if lo[0] < l:
                    lo.popleft()
            best = max(best, r - l + 1)
        return best
`

export function trace({ nums = [], limit = 0 } = {}) {
  if (!nums.length || nums.length > 12 || limit < 0) return only(nums, T('nums 有 1 到 12 个整数，limit 不能是负数。', 'nums holds 1 to 12 integers and limit is not negative.'))
  const { steps, snap } = makeRecorder(nums)
  const hi = []
  const lo = []
  let l = 0
  let best = 0
  const S = (r, o) => snap({ left: l, right: r, window: win(l, r), vars: [{ name: 'hi', value: hi.map((i) => nums[i]).join(' ') || '-' }, { name: 'lo', value: lo.map((i) => nums[i]).join(' ') || '-' }, { name: 'best', value: best }], ...o })
  snap({ vars: [{ name: 'limit', value: limit }], line: [3, 4], speaker: 'L', say: T(`窗口里最大值减最小值不能超过 ${limit}。hi 的队首是最大值，lo 的队首是最小值。`, `Inside the window, max minus min may not exceed ${limit}. The front of hi is the max and the front of lo is the min.`) })
  nums.forEach((x, r) => {
    while (hi.length && nums[hi[hi.length - 1]] <= x) hi.pop()
    while (lo.length && nums[lo[lo.length - 1]] >= x) lo.pop()
    hi.push(r)
    lo.push(r)
    let shrunk = false
    while (nums[hi[0]] - nums[lo[0]] > limit) {
      shrunk = true
      l++
      if (hi[0] < l) hi.shift()
      if (lo[0] < l) lo.shift()
    }
    const len = r - l + 1
    const rec = len > best
    best = Math.max(best, len)
    S(r, { line: shrunk ? [12, 13, 14, 15, 16, 17, 18] : [6, 8, 10, 11, 18], speaker: 'R', mood: rec ? 'happy' : 'calm', say: T(`纳入 ${x}${shrunk ? `，差超过 ${limit}，左端收缩到下标 ${l}` : ''}。窗口长度 ${len}${rec ? '，新纪录' : ''}。`, `Take in ${x}${shrunk ? `; the spread exceeds ${limit}, so the left end moves to index ${l}` : ''}. Window length ${len}${rec ? ', a new record' : ''}.`) })
  })
  snap({ vars: [{ name: 'best', value: best }], line: 19, speaker: 'L', mood: 'happy', say: T(`扫描完了。答案 = ${best}。`, `The scan is done. Answer = ${best}.`) })
  return steps
}
