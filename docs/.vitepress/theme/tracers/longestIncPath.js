// Leetcode 329 · 矩阵中的最长递增路径
// 故事：只许往高处走。每块石头上刻下「从这里最多还能走几步」，刻过就不再重走。
import { makeRecorder, only } from './_kit.js'
import { toGrid, rect } from './_cells.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def longestIncreasingPath(self, matrix: List[List[int]]) -> int:
        m, n = len(matrix), len(matrix[0])
        @cache
        def dfs(i, j):
            best = 1
            for x, y in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):
                if 0 <= x < m and 0 <= y < n and matrix[x][y] > matrix[i][j]:
                    best = max(best, 1 + dfs(x, y))
            return best
        return max(dfs(i, j) for i in range(m) for j in range(n))
`

export function trace({ matrix = [] } = {}) {
  const g = toGrid(matrix)
  if (!rect(g, 3, 4)) return only([], T('请输入整数网格，分号分行，最多 3 行 4 列。', 'Enter an integer grid, rows separated by semicolons, at most 3 by 4.'))
  const { steps, snap } = makeRecorder([])
  const m = g.length
  const n = g[0].length
  const memo = g.map((r) => r.map(() => 0))
  const S = (marks, o) => snap({ cells: [], table: { cols: g[0].map((_, j) => j), rows: g.map((r, i) => ({ label: String(i), cells: r.map(String), marks: marks(i), notes: Object.fromEntries(r.map((_, j) => [j, memo[i][j] || '']).filter((e) => e[1])) })) }, ...o })
  S(() => ({}), { line: [3, 4], speaker: 'K', say: T('格子角上的小数字：从这一格出发的最长递增路径长度。', 'The small number on a cell is the longest increasing path starting there.') })
  const dfs = (i, j) => {
    if (memo[i][j]) return memo[i][j]
    let best = 1
    const used = []
    for (const [x, y] of [[i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1]]) {
      if (x >= 0 && x < m && y >= 0 && y < n && g[x][y] > g[i][j]) {
        best = Math.max(best, 1 + dfs(x, y))
        used.push([x, y])
      }
    }
    memo[i][j] = best
    S((r) => Object.fromEntries([...used.filter(([x]) => x === r).map(([, y]) => [y, 'warn']), ...(r === i ? [[j, 'add']] : [])]), { line: used.length ? [8, 9, 10] : [6, 10], speaker: 'K', say: used.length ? T(`(${i},${j}) 的 ${g[i][j]}：更高的邻居都算好了，取最长的再加 1，得 ${best}。`, `${g[i][j]} at (${i},${j}): its higher neighbours are done; take the longest and add 1 for ${best}.`) : T(`(${i},${j}) 的 ${g[i][j]} 周围没有更高的，长度 1。`, `${g[i][j]} at (${i},${j}) has no higher neighbour, so its length is 1.`) })
    return best
  }
  let ans = 0
  for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) ans = Math.max(ans, dfs(i, j))
  S(() => ({}), { line: 11, speaker: 'K', mood: 'happy', say: T(`所有小数字里最大的一个就是结果。答案 = ${ans}。`, `The largest small number is the result. Answer = ${ans}.`) })
  return steps
}
