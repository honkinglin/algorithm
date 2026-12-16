// Leetcode 62 · 不同路径
// 故事：机器人只能向右或向下走。到每个格子的走法数 = 从上面来的走法数 + 从左边来的走法数。
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def uniquePaths(self, m: int, n: int) -> int:
        dp = [[1] * n for _ in range(m)]
        for i in range(1, m):
            for j in range(1, n):
                dp[i][j] = dp[i - 1][j] + dp[i][j - 1]
        return dp[m - 1][n - 1]
`

export function trace({ m = 0, n = 0 } = {}) {
  if (!Number.isInteger(m) || !Number.isInteger(n) || m < 1 || n < 1) return only([], 'm 和 n 都要大于等于 1。')
  if (m > 7 || n > 8) return only([], 'm 最多 7，n 最多 8。')
  const { steps, snap } = makeRecorder([])
  const dp = Array.from({ length: m }, (_, i) => Array.from({ length: n }, (_, j) => (i === 0 || j === 0 ? 1 : '')))
  const marks = Array.from({ length: m }, (_, i) => ({}))
  const T = (cur, from) => {
    const rows = dp.map((r, i) => {
      const mk = {}
      r.forEach((v, j) => { if (v !== '') mk[j] = 'add' })
      return { label: `行 ${i}`, cells: [...r], marks: mk }
    })
    if (cur) {
      rows[cur[0]].marks[cur[1]] = 'probe'
      from.forEach(([a, b]) => { rows[a].marks[b] = 'warn' })
    }
    return { rows }
  }
  snap({ cells: [], table: T(null, []), vars: [], line: [3], speaker: 'K', say: `${m} 行 ${n} 列的网格，机器人从左上角出发，每次向右或向下走一步。dp[i][j] 表示「走到第 i 行第 j 列有几种走法」。第一行和第一列只有一条路（一直向右 / 一直向下），都是 1。其余格子先空着。` })
  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++) {
      dp[i][j] = dp[i - 1][j] + dp[i][j - 1]
      snap({ cells: [], table: T([i, j], [[i - 1, j], [i, j - 1]]), vars: [{ name: 'i', value: i }, { name: 'j', value: j }], line: [4, 5, 6], speaker: 'K', mood: 'happy', say: `走到第 ${i} 行第 ${j} 列，只可能是从上面（${dp[i - 1][j]} 种走法）或从左边（${dp[i][j - 1]} 种走法）来的。dp[${i}][${j}] = ${dp[i - 1][j]} + ${dp[i][j - 1]} = ${dp[i][j]}。` })
    }
  }
  const rows = T(null, []).rows
  rows[m - 1].marks[n - 1] = 'add'
  snap({ cells: [], table: { rows }, vars: [], line: [7], speaker: 'K', mood: 'happy', say: `右下角就是终点。答案 = ${dp[m - 1][n - 1]}。` })
  return steps
}
