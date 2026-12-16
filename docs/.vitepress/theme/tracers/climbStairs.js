// Leetcode 70 · 爬楼梯
// 故事：想知道到第 i 阶有几种走法，只要看最后一步是从哪来的：从 i-1 阶迈 1 步，或者从 i-2 阶迈 2 步。
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def climbStairs(self, n: int) -> int:
        if n <= 2:
            return n
        dp = [0] * (n + 1)
        dp[1] = 1
        dp[2] = 2
        for i in range(3, n + 1):
            dp[i] = dp[i - 1] + dp[i - 2]
        return dp[n]
`

export function trace({ n = 0 } = {}) {
  if (!Number.isInteger(n) || n < 1) return only([], '台阶数 n 要大于等于 1。')
  if (n > 20) return only([], 'n 最多 20（太大表格放不下）。')
  const { steps, snap } = makeRecorder([])
  if (n <= 2) {
    const cells = ['', ...Array.from({ length: n }, (_, i) => i + 1)]
    snap({ cells: [], table: { rows: [{ label: 'dp[i]', cells, marks: { [n]: 'add' } }] }, vars: [{ name: 'n', value: n }], line: [3, 4], speaker: 'K', mood: 'happy', say: n === 1 ? '只有 1 阶：只有一种走法，迈 1 步。答案 = 1。' : '只有 2 阶：1+1 或者直接迈 2 步，两种走法。答案 = 2。' })
    return steps
  }
  const dp = Array(n + 1).fill('')
  const T = (marks, notes) => ({ rows: [{ label: 'dp[i]', cells: [...dp], marks, notes }] })
  dp[0] = 0
  dp[1] = 1
  dp[2] = 2
  const base = { 0: 'drop', 1: 'add', 2: 'add' }
  snap({ cells: [], table: T(base), vars: [{ name: 'n', value: n }], line: [5, 6, 7], speaker: 'K', say: 'dp[i] 表示「爬到第 i 阶有多少种走法」。先把最小的情况填好：1 阶只有 1 种，2 阶有 2 种（1+1 或 2）。dp[0] 不用。' })
  const done = { ...base }
  for (let i = 3; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2]
    snap({ cells: [], table: T({ ...done, [i]: 'probe', [i - 1]: 'warn', [i - 2]: 'warn' }, { [i - 1]: '迈1步', [i - 2]: '迈2步' }), vars: [{ name: 'i', value: i }], line: [8, 9], speaker: 'K', mood: 'happy', say: `到第 ${i} 阶，最后一步只有两种可能：从第 ${i - 1} 阶迈 1 步（${dp[i - 1]} 种走法），或者从第 ${i - 2} 阶迈 2 步（${dp[i - 2]} 种走法）。dp[${i}] = ${dp[i - 1]} + ${dp[i - 2]} = ${dp[i]}。` })
    done[i] = 'add'
  }
  snap({ cells: [], table: T({ ...done, [n]: 'add' }), vars: [{ name: 'n', value: n }], line: [10], speaker: 'K', mood: 'happy', say: `填完了，dp[${n}] 就是答案。答案 = ${dp[n]}。` })
  return steps
}
