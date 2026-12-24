// Leetcode 2945 · 找到最大非递减数组的长度
// 故事：把连续的几个数打包成和：段越多越好，但每段的和不能比前一段小，所以最后一段要尽量小。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def findMaximumLength(self, nums: List[int]) -> int:
        pre = [0]
        for x in nums:
            pre.append(pre[-1] + x)
        n = len(nums)
        dp, last = [0] * (n + 1), [0] * (n + 1)
        q = deque([0])
        for i in range(1, n + 1):
            while len(q) > 1 and pre[q[1]] + last[q[1]] <= pre[i]:
                q.popleft()
            j = q[0]
            dp[i], last[i] = dp[j] + 1, pre[i] - pre[j]
            while q and pre[q[-1]] + last[q[-1]] >= pre[i] + last[i]:
                q.pop()
            q.append(i)
        return dp[n]
`

export function trace({ nums = [] } = {}) {
  const n = nums.length
  if (!n || n > 10 || nums.some((x) => x < 1)) return only(nums, T('请输入 1 到 10 个正整数。', 'Enter 1 to 10 positive integers.'))
  const pre = [0]
  nums.forEach((x) => pre.push(pre[pre.length - 1] + x))
  const dp = [0]
  const last = [0]
  const q = [0]
  const { steps, snap } = makeRecorder(nums)
  const S = (i, o) => snap({ right: i ? i - 1 : null, stack: { type: 'queue', items: q.map((j) => `${j}:${pre[j] + last[j]}`), label: T('门槛', 'threshold') }, vars: [{ name: 'dp', value: JSON.stringify(dp) }, { name: 'last', value: JSON.stringify(last) }], ...o })
  S(0, { line: [3, 6, 7, 8], speaker: 'K', say: T('dp[i] 是前 i 个数最多分几段，last[i] 是此时最后一段的和。想接在 j 后面，前缀和要达到 pre[j] + last[j]。', 'dp[i] is the most segments for the first i numbers and last[i] the final segment sum. To extend j the prefix must reach pre[j] + last[j].') })
  for (let i = 1; i <= n; i++) {
    while (q.length > 1 && pre[q[1]] + last[q[1]] <= pre[i]) q.shift()
    const j = q[0]
    dp[i] = dp[j] + 1
    last[i] = pre[i] - pre[j]
    while (q.length && pre[q[q.length - 1]] + last[q[q.length - 1]] >= pre[i] + last[i]) q.pop()
    q.push(i)
    S(i, { window: [j, i - 1], line: [10, 12, 13, 14, 16], speaker: 'K', say: T(`前 ${i} 个：接在位置 ${j} 后面，最后一段是下标 ${j} 到 ${i - 1}，和为 ${last[i]}，共 ${dp[i]} 段。`, `First ${i}: extend position ${j}; the last segment covers indices ${j} to ${i - 1} with sum ${last[i]}, ${dp[i]} segment${dp[i] === 1 ? '' : 's'}.`) })
  }
  S(n, { line: 17, speaker: 'K', mood: 'happy', say: T(`全部处理完。答案 = ${dp[n]}。`, `Everything is processed. Answer = ${dp[n]}.`) })
  return steps
}
