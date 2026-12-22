// (English narration)
// Leetcode 62 · Unique Paths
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
  if (!Number.isInteger(m) || !Number.isInteger(n) || m < 1 || n < 1) return only([], 'm and n must both be at least 1.')
  if (m > 7 || n > 8) return only([], 'm is at most 7 and n at most 8.')
  const { steps, snap } = makeRecorder([])
  const dp = Array.from({ length: m }, (_, i) => Array.from({ length: n }, (_, j) => (i === 0 || j === 0 ? 1 : '')))
  const marks = Array.from({ length: m }, (_, i) => ({}))
  const T = (cur, from) => {
    const rows = dp.map((r, i) => {
      const mk = {}
      r.forEach((v, j) => { if (v !== '') mk[j] = 'add' })
      return { label: `Row ${i}`, cells: [...r], marks: mk }
    })
    if (cur) {
      rows[cur[0]].marks[cur[1]] = 'probe'
      from.forEach(([a, b]) => { rows[a].marks[b] = 'warn' })
    }
    return { rows }
  }
  snap({ cells: [], table: T(null, []), vars: [], line: [3], speaker: 'K', say: `A grid with ${m} rows and ${n} columns. The robot starts at the top-left and moves one step right or down each time. dp[i][j] is “the number of ways to reach row i, column j”. The first row and first column have only one path (always right / always down), so they are all 1. Leave the other cells empty for now.` })
  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++) {
      dp[i][j] = dp[i - 1][j] + dp[i][j - 1]
      snap({ cells: [], table: T([i, j], [[i - 1, j], [i, j - 1]]), vars: [{ name: 'i', value: i }, { name: 'j', value: j }], line: [4, 5, 6], speaker: 'K', mood: 'happy', say: `To reach row ${i}, column ${j}, the robot can only come from above (${dp[i - 1][j]} ways) or from the left (${dp[i][j - 1]} ways). dp[${i}][${j}] = ${dp[i - 1][j]} + ${dp[i][j - 1]} = ${dp[i][j]}.` })
    }
  }
  const rows = T(null, []).rows
  rows[m - 1].marks[n - 1] = 'add'
  snap({ cells: [], table: { rows }, vars: [], line: [7], speaker: 'K', mood: 'happy', say: `The bottom-right cell is the goal. Answer = ${dp[m - 1][n - 1]}.` })
  return steps
}
