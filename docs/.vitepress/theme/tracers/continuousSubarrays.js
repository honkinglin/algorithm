// Leetcode 2762 · 不间断子数组
// 故事：窗口里任意两人身高差不超过 2；每来一个新人，就多出「以 TA 结尾」的那么多段。
import { makeRecorder, only, win } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def continuousSubarrays(self, nums: List[int]) -> int:
        count = Counter()
        l = ans = 0
        for r, x in enumerate(nums):
            count[x] += 1
            while max(count) - min(count) > 2:
                count[nums[l]] -= 1
                if not count[nums[l]]:
                    del count[nums[l]]
                l += 1
            ans += r - l + 1
        return ans
`

export function trace({ nums = [] } = {}) {
  if (!nums.length || nums.length > 12) return only(nums, T('nums 有 1 到 12 个整数。', 'nums holds 1 to 12 integers.'))
  const { steps, snap } = makeRecorder(nums)
  const count = new Map()
  let l = 0
  let ans = 0
  const show = () => Object.fromEntries([...count].sort((a, b) => a[0] - b[0]))
  snap({ vars: [{ name: 'ans', value: ans }], line: [3, 4], speaker: 'L', say: T('窗口里最大值减最小值不超过 2 就合格。count 记录窗口里每种数有几个，最多只有 3 种。', 'A window is valid when max minus min is at most 2. count tallies each value inside, at most 3 kinds.') })
  nums.forEach((x, r) => {
    count.set(x, (count.get(x) || 0) + 1)
    const from = l
    while (Math.max(...count.keys()) - Math.min(...count.keys()) > 2) {
      count.set(nums[l], count.get(nums[l]) - 1)
      if (!count.get(nums[l])) count.delete(nums[l])
      l++
    }
    const add = r - l + 1
    ans += add
    snap({ left: l, right: r, window: win(l, r), vars: [{ name: 'count', value: show(), kind: 'map' }, { name: 'ans', value: ans }], line: l > from ? [7, 8, 9, 10, 11, 12] : [6, 7, 12], speaker: 'R', mood: l > from ? 'surprised' : 'calm', say: T(`纳入 ${x}${l > from ? `，差超过 2，左端收到下标 ${l}` : ''}。以它结尾的合格子数组有 ${add} 个。`, `Take in ${x}${l > from ? `; the spread exceeds 2, so the left end moves to ${l}` : ''}. ${add} valid subarray${add === 1 ? ' ends' : 's end'} here.`) })
  })
  snap({ vars: [{ name: 'ans', value: ans }], line: 13, speaker: 'L', mood: 'happy', say: T(`全部加起来。答案 = ${ans}。`, `Add them all up. Answer = ${ans}.`) })
  return steps
}
