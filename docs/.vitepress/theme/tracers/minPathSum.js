// Leetcode 64 · 最小路径和
// 故事：每个路口记下「走到这里最少花多少钱」，只从上面或左面过来。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def minPathSum(self, grid: List[List[int]]) -> int:
        m, n = len(grid), len(grid[0])
        dp = [[0] * n for _ in range(m)]
        for i in range(m):
            for j in range(n):
                if i == 0 and j == 0:
                    dp[i][j] = grid[0][0]
                elif i == 0:
                    dp[i][j] = dp[i][j - 1] + grid[i][j]
                elif j == 0:
                    dp[i][j] = dp[i - 1][j] + grid[i][j]
                else:
                    dp[i][j] = min(dp[i - 1][j], dp[i][j - 1]) + grid[i][j]
        return dp[m - 1][n - 1]
`

const parse = (v) => (Array.isArray(v) ? v.map((r) => [...r]) : String(v).split(/[;；|\/]/).map((r) => (r.match(/\d+/g) || []).map(Number)).filter((r) => r.length))

export function trace({ grid = [] } = {}) {
  const g = parse(grid)
  const m = g.length
  const n = m ? g[0].length : 0
  if (!m || m > 4 || n > 5 || g.some((r) => r.length !== n)) return only([], T('请输入最多 4 行 5 列的网格，如 1,3,1;1,5,1;4,2,1。', 'Enter a grid of at most 4 rows and 5 columns, e.g. 1,3,1;1,5,1;4,2,1.'))
  const { steps, snap } = makeRecorder([])
  const dp = g.map((r) => r.map(() => ''))
  const table = (marks = {}) => ({ cols: Array.from({ length: n }, (_, j) => j), rows: [...g.map((r, i) => ({ label: T(`费用 ${i}`, `cost ${i}`), cells: [...r], marks: marks.g?.[i] || {} })), ...dp.map((r, i) => ({ label: `dp ${i}`, cells: [...r], marks: marks.dp?.[i] || {} }))] })
  const S = (marks, o) => snap({ cells: [], table: table(marks), vars: [], ...o })
  S({}, { line: [3, 4], speaker: 'K', say: T('上半部分是每格的费用，下半部分 dp 是走到这格的最小总费用。只能向右或向下走。', 'The upper rows are cell costs, the lower dp rows the cheapest total to reach each cell. Moves go right or down only.') })
  for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) {
    const up = i ? dp[i - 1][j] : null
    const lf = j ? dp[i][j - 1] : null
    const from = up === null ? lf : lf === null ? up : Math.min(up, lf)
    dp[i][j] = (from ?? 0) + g[i][j]
    const mk = { g: { [i]: { [j]: 'probe' } }, dp: { [i]: { [j]: 'probe' } } }
    if (up !== null) (mk.dp[i - 1] ||= {})[j] = 'warn'
    if (lf !== null) mk.dp[i][j - 1] = 'warn'
    const say = up === null && lf === null ? T(`起点的总费用就是它自己：${g[i][j]}。`, `The start costs just itself: ${g[i][j]}.`)
      : up === null ? T(`第一行只能从左边来：${lf} + ${g[i][j]} = ${dp[i][j]}。`, `The first row is reachable only from the left: ${lf} + ${g[i][j]} = ${dp[i][j]}.`)
        : lf === null ? T(`第一列只能从上面来：${up} + ${g[i][j]} = ${dp[i][j]}。`, `The first column is reachable only from above: ${up} + ${g[i][j]} = ${dp[i][j]}.`)
          : T(`上面是 ${up}，左边是 ${lf}，挑便宜的 ${from}，加上本格 ${g[i][j]}，得 ${dp[i][j]}。`, `Above is ${up}, left is ${lf}: take the cheaper ${from}, add this cell's ${g[i][j]}, giving ${dp[i][j]}.`)
    S(mk, { line: up === null && lf === null ? [7, 8] : up === null ? [9, 10] : lf === null ? [11, 12] : [13, 14], speaker: 'K', say })
  }
  S({ dp: { [m - 1]: { [n - 1]: 'add' } } }, { line: 15, speaker: 'K', mood: 'happy', say: T(`右下角就是终点。答案 = ${dp[m - 1][n - 1]}。`, `The bottom-right cell is the goal. Answer = ${dp[m - 1][n - 1]}.`) })
  return steps
}
