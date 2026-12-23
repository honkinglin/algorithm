// Leetcode 221 · 最大正方形
// 故事：铺地砖：一块砖能当大正方形的右下角，要看左、上、左上三位邻居。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def maximalSquare(self, matrix: List[List[str]]) -> int:
        m, n = len(matrix), len(matrix[0])
        dp = [[0] * (n + 1) for _ in range(m + 1)]
        side = 0
        for i in range(m):
            for j in range(n):
                if matrix[i][j] == '1':
                    dp[i + 1][j + 1] = 1 + min(dp[i][j], dp[i][j + 1], dp[i + 1][j])
                    side = max(side, dp[i + 1][j + 1])
        return side * side
`

const parse = (v) => (Array.isArray(v) ? v : String(v ?? '').split(';').map((r) => [...r.replace(/[^01]/g, '')]))

export function trace({ matrix = [] } = {}) {
  const g = parse(matrix)
  const m = g.length
  const n = g[0]?.length ?? 0
  if (!n || m > 5 || n > 6 || g.some((r) => r.length !== n)) return only([], T('请输入由 0 和 1 组成的整齐矩阵，最多 5 行 6 列，用分号换行。', 'Enter a rectangle of 0s and 1s, at most 5 by 6, rows separated by semicolons.'))
  const { steps, snap } = makeRecorder([])
  const dp = g.map((r) => r.map(() => null))
  let side = 0
  const at = (i, j) => (i < 0 || j < 0 ? 0 : dp[i][j])
  const S = (ci, cj, o) => snap({ cells: [], table: { cols: g[0].map((_, j) => j), rows: g.map((r, i) => ({ label: String(i), cells: r.map((v, j) => (dp[i][j] === null ? v : String(dp[i][j]))), marks: Object.fromEntries(r.map((_, j) => [j, i === ci && j === cj ? 'probe' : (i === ci && j === cj - 1) || (j === cj && i === ci - 1) || (i === ci - 1 && j === cj - 1) ? 'warn' : dp[i][j] === null ? 'drop' : null]).filter((e) => e[1])) })) }, vars: [{ name: 'side', value: side }], ...o })
  S(null, null, { line: [3, 4, 5], speaker: 'K', say: T('每一格改写成「以它为右下角的最大全 1 正方形边长」。灰色的格子还没算。', 'Rewrite each cell as the side of the largest all-1 square ending there. Grey cells are not computed yet.') })
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (g[i][j] !== '1') {
        dp[i][j] = 0
        continue
      }
      const d = at(i - 1, j - 1)
      const u = at(i - 1, j)
      const l = at(i, j - 1)
      dp[i][j] = 1 + Math.min(d, u, l)
      side = Math.max(side, dp[i][j])
      S(i, j, { line: [8, 9, 10], speaker: 'K', say: T(`(${i},${j}) 是 1。左上 ${d}、上 ${u}、左 ${l}，取最小再加 1，得 ${dp[i][j]}。`, `(${i},${j}) is 1. Diagonal ${d}, up ${u}, left ${l}: the smallest plus 1 is ${dp[i][j]}.`) })
    }
  }
  S(null, null, { line: 11, speaker: 'K', mood: 'happy', say: T(`最大边长是 ${side}，面积是它的平方。答案 = ${side * side}。`, `The largest side is ${side}, and the area is its square. Answer = ${side * side}.`) })
  return steps
}
