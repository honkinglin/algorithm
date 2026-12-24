// Leetcode 1425 · 带限制的子序列和
// 故事：跳格子攒金币，每次最多跨 k 步；队首永远是最近 k 格里最好的那一格。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def constrainedSubsetSum(self, nums: List[int], k: int) -> int:
        dp = []
        q = deque()
        for i, x in enumerate(nums):
            if q and q[0] < i - k:
                q.popleft()
            best = dp[q[0]] if q else 0
            dp.append(x + max(best, 0))
            while q and dp[q[-1]] <= dp[i]:
                q.pop()
            q.append(i)
        return max(dp)
`

export function trace({ nums = [], k = 1 } = {}) {
  if (!nums.length || nums.length > 10 || k < 1 || k > 10) return only(nums, T('nums 有 1 到 10 个整数，k 在 1 到 10 之间。', 'nums holds 1 to 10 integers and k is between 1 and 10.'))
  const { steps, snap } = makeRecorder(nums)
  const dp = []
  const q = []
  const S = (i, o) => snap({ right: i, stack: { type: 'queue', items: q.map((j) => `${j}:${dp[j]}`), label: T('候选', 'candidates') }, vars: [{ name: 'dp', value: JSON.stringify(dp) }], ...o })
  S(null, { line: [3, 4], speaker: 'K', say: T(`dp[i] = 以第 i 个数结尾的最大和。前一个选的数最多离它 ${k} 步。`, `dp[i] is the best sum ending at element i. The previous chosen element is at most ${k} away.`) })
  nums.forEach((x, i) => {
    if (q.length && q[0] < i - k) q.shift()
    const best = q.length ? dp[q[0]] : 0
    const from = q.length && best > 0 ? q[0] : null
    dp.push(x + Math.max(best, 0))
    while (q.length && dp[q[q.length - 1]] <= dp[i]) q.pop()
    q.push(i)
    S(i, { marks: from === null ? {} : { [from]: 'add' }, line: [8, 9, 10, 11, 12], speaker: 'K', say: from === null ? T(`前面没有值得接的（都 ≤ 0 或还没有），dp[${i}] = ${x}。`, `Nothing before is worth extending, so dp[${i}] = ${x}.`) : T(`接在下标 ${from} 后面：${x} + ${best} = ${dp[i]}。`, `Extend from index ${from}: ${x} + ${best} = ${dp[i]}.`) })
  })
  const out = Math.max(...dp)
  S(null, { line: 13, speaker: 'K', mood: 'happy', say: T(`dp 里最大的就是结果。答案 = ${out}。`, `The largest dp value wins. Answer = ${out}.`) })
  return steps
}
