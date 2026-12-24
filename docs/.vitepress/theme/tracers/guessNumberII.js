// Leetcode 375 · 猜数字大小 II
// 故事：猜错要付钱：先想好第一口猜几，对方总让你走最贵的那边，你要让这个最贵尽量便宜。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def getMoneyAmount(self, n: int) -> int:
        dp = [[0] * (n + 2) for _ in range(n + 2)]
        for length in range(2, n + 1):
            for i in range(1, n - length + 2):
                j = i + length - 1
                dp[i][j] = min(k + max(dp[i][k - 1], dp[k + 1][j]) for k in range(i, j + 1))
        return dp[1][n]
`

export function trace({ n = 1 } = {}) {
  if (!Number.isInteger(n) || n < 1 || n > 8) return only([], T('为了看得清，n 取 1 到 8。', 'To keep the table readable, n is 1 to 8.'))
  const { steps, snap } = makeRecorder([])
  const dp = Array.from({ length: n + 2 }, () => Array(n + 2).fill(0))
  const cols = Array.from({ length: n }, (_, i) => i + 1)
  const S = (ci, cj, o) => snap({ cells: [], table: { cols, rows: cols.map((i) => ({ label: String(i), cells: cols.map((j) => (j < i ? '-' : j === i ? '0' : dp[i][j] ? String(dp[i][j]) : '')), marks: ci === i ? { [cj - 1]: 'probe' } : {} })) }, ...o })
  S(null, null, { line: [3], speaker: 'K', say: T('dp[i][j]：数字一定在 i 到 j 之间时，保证猜中最少要准备多少钱。只剩一个数时不用花钱。', 'dp[i][j] is the money needed to be sure of winning when the number lies in i..j. A single number costs nothing.') })
  for (let len = 2; len <= n; len++) {
    for (let i = 1; i + len - 1 <= n; i++) {
      const j = i + len - 1
      let best = Infinity
      let pick = i
      for (let k = i; k <= j; k++) {
        const c = k + Math.max(k - 1 >= i ? dp[i][k - 1] : 0, k + 1 <= j ? dp[k + 1][j] : 0)
        if (c < best) { best = c; pick = k }
      }
      dp[i][j] = best
      S(i, j, { line: [5, 6, 7], speaker: 'K', say: T(`区间 ${i}..${j}：先猜 ${pick} 最划算，付 ${pick} 加上两边里更贵的那个，共 ${best}。`, `Range ${i}..${j}: guessing ${pick} first is best; pay ${pick} plus the costlier side, ${best} in total.`) })
    }
  }
  const out = n === 1 ? 0 : dp[1][n]
  S(n === 1 ? null : 1, n, { line: 8, speaker: 'K', mood: 'happy', say: T(`整个区间 1..${n} 的值就是结果。答案 = ${out}。`, `The value for the whole range 1..${n} is the result. Answer = ${out}.`) })
  return steps
}
