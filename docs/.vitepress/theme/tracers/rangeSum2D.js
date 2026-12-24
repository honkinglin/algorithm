// Leetcode 304 · 二维区域和检索
// 故事：先做好「从左上角到每一格」的总账，任何一块矩形都能用四个数加减出来。
import { makeRecorder, only } from './_kit.js'
import { toGrid, rect, gridTable } from './_cells.js'
import { parseOps } from './_ops.js'
import { finalSay } from './_design.js'
import { T } from './_lang.js'

export const code = `class NumMatrix:
    def __init__(self, matrix: List[List[int]]):
        m, n = len(matrix), len(matrix[0])
        self.pre = [[0] * (n + 1) for _ in range(m + 1)]
        for i in range(m):
            for j in range(n):
                self.pre[i + 1][j + 1] = self.pre[i][j + 1] + self.pre[i + 1][j] - self.pre[i][j] + matrix[i][j]

    def sumRegion(self, row1: int, col1: int, row2: int, col2: int) -> int:
        p = self.pre
        return p[row2 + 1][col2 + 1] - p[row1][col2 + 1] - p[row2 + 1][col1] + p[row1][col1]
`

// 查询写成 "q2,1,4,3;q1,1,2,2"
const queries = (v) => (Array.isArray(v) ? v : String(v ?? '').split(/[;；]/).filter(Boolean).map((s) => ['sumRegion', ...(s.match(/\d+/g) || []).map(Number)]))

export function trace({ matrix = [], ops = [] } = {}) {
  const g = toGrid(matrix)
  const Q = queries(ops)
  if (!rect(g, 5, 5) || !Q.length || Q.length > 5 || Q.some(([, a, b, c, d]) => !(a >= 0 && b >= 0 && c >= a && d >= b && c < g.length && d < g[0].length))) return only([], T('matrix 最多 5×5（行用分号分开）；查询写成 q行1,列1,行2,列2（最多 5 个，下标要在范围内）。', 'matrix is at most 5 by 5 (rows separated by semicolons); write queries as qr1,c1,r2,c2 (at most 5, within range).'))
  const m = g.length
  const n = g[0].length
  const { steps, snap } = makeRecorder([])
  const pre = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0))
  const S = (table, o) => snap({ cells: [], table, ...o })
  S(gridTable(g), { line: [2, 3, 4], speaker: 'K', say: T('这是原矩阵。建一张前缀和表，pre[i][j] 是左上角 i 行 j 列的总和。', 'This is the matrix. Build a table where pre[i][j] is the sum of the top-left i rows and j columns.') })
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) pre[i + 1][j + 1] = pre[i][j + 1] + pre[i + 1][j] - pre[i][j] + g[i][j]
    S(gridTable(pre, (r) => (r === i + 1 ? 'add' : null)), { line: [5, 6, 7], speaker: 'K', say: T(`填好第 ${i + 1} 行：上面 + 左面 - 左上（重复算了）+ 当前数。`, `Row ${i + 1} filled: above + left - diagonal (counted twice) + the value.`) })
  }
  const got = [null]
  for (const [, a, b, c, d] of Q) {
    const v = pre[c + 1][d + 1] - pre[a][d + 1] - pre[c + 1][b] + pre[a][b]
    got.push(v)
    S(gridTable(pre, (r, col) => (r === c + 1 && col === d + 1) || (r === a && col === b) ? 'add' : (r === a && col === d + 1) || (r === c + 1 && col === b) ? 'conflict' : null), { line: [10, 11], speaker: 'K', say: T(`查 (${a},${b}) 到 (${c},${d})：绿的相加、红的减去，${pre[c + 1][d + 1]} - ${pre[a][d + 1]} - ${pre[c + 1][b]} + ${pre[a][b]} = ${v}。`, `Query (${a},${b}) to (${c},${d}): add green, subtract red: ${pre[c + 1][d + 1]} - ${pre[a][d + 1]} - ${pre[c + 1][b]} + ${pre[a][b]} = ${v}.`) })
  }
  S(gridTable(pre), { line: 11, speaker: 'K', mood: 'happy', say: finalSay(got.slice(1)) })
  return steps
}
