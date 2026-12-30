// Leetcode 343 · 整数拆分
// 故事：切绳子，切下一段后，剩下的要么不切，要么沿用之前算好的最优切法。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def integerBreak(self, n: int) -> int:
        dp = [0] * (n + 1)
        for i in range(2, n + 1):
            for j in range(1, i):
                dp[i] = max(dp[i], j * (i - j), j * dp[i - j])
        return dp[n]
`

export function trace({ n = 0 } = {}) {
  n = Number(n)
  if (!Number.isInteger(n) || n < 2 || n > 14) return only([], T('请输入 2 到 14 的整数。', 'Enter an integer from 2 to 14.'))
  const dp = Array(n + 1).fill(0)
  const shown = dp.map((_, i) => (i < 2 ? '0' : '?'))
  const { steps, snap } = makeRecorder(shown)
  const S = (marks, o) => snap({ cells: [...shown], marks, ...o })
  S({}, { line: 3, speaker: 'K', say: T('dp[i] 是长度 i 至少切一刀后，各段乘积的最大值。下标就是长度。', 'dp[i] is the best product for length i with at least one cut. The index is the length.') })
  for (let i = 2; i <= n; i++) {
    let best = 0
    let bj = 1
    for (let j = 1; j < i; j++) {
      const v = Math.max(j * (i - j), j * dp[i - j])
      if (v > best) { best = v; bj = j }
    }
    dp[i] = best
    shown[i] = String(best)
    const rest = i - bj
    const again = bj * dp[rest] > bj * rest
    S({ [rest]: 'probe', [i]: 'add' }, { line: [5, 6], speaker: 'K', say: T(`长度 ${i}：最好先切下 ${bj}，剩下的 ${rest} ${again ? `继续切（得 ${dp[rest]}）` : '不再切'}，乘积 ${best}。`, `Length ${i}: cut off ${bj} first and ${again ? `keep cutting the remaining ${rest} (worth ${dp[rest]})` : `leave the remaining ${rest} whole`}, product ${best}.`) })
  }
  S({ [n]: 'add' }, { line: 7, speaker: 'K', mood: 'happy', say: T(`长度 ${n} 的最大乘积。答案 = ${dp[n]}。`, `The best product for length ${n}. Answer = ${dp[n]}.`) })
  return steps
}
