// Leetcode 120 · 三角形最小路径和
// 故事：从山脚往山顶算：每个台阶只记下面两条路里更省力的那条。
import { makeRecorder, only } from './_kit.js'
import { toGrid } from './_cells.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def minimumTotal(self, triangle: List[List[int]]) -> int:
        dp = triangle[-1][:]
        for i in range(len(triangle) - 2, -1, -1):
            for j in range(i + 1):
                dp[j] = triangle[i][j] + min(dp[j], dp[j + 1])
        return dp[0]
`

export function trace({ triangle = [] } = {}) {
  const g = toGrid(triangle)
  if (!g.length || g.length > 5 || g.some((r, i) => r.length !== i + 1)) return only([], T('分号分行，第 1 行 1 个数、第 2 行 2 个……最多 5 行。', 'Rows separated by semicolons with 1, 2, 3 ... numbers, at most 5 rows.'))
  const { steps, snap } = makeRecorder([])
  const n = g.length
  const dp = [...g[n - 1]]
  const pad = (r) => Array.from({ length: n }, (_, j) => (j < r.length ? String(r[j]) : '·'))
  const S = (row, marks, dmarks, o) => snap({ cells: [], table: { cols: dp.map((_, j) => j), rows: [...g.map((r, i) => ({ label: String(i), cells: pad(r), marks: i === row ? marks : {} })), { label: 'dp', cells: dp.map(String), marks: dmarks }] }, ...o })
  S(-1, {}, {}, { line: 3, speaker: 'K', say: T('dp 先抄一份最底层：从这里出发的代价就是自己。', 'Start dp as a copy of the bottom row: from there the cost is the number itself.') })
  for (let i = n - 2; i >= 0; i--) {
    for (let j = 0; j <= i; j++) {
      const a = dp[j]
      const b = dp[j + 1]
      dp[j] = g[i][j] + Math.min(a, b)
      S(i, { [j]: 'probe' }, { [j]: 'add', [j + 1]: 'warn' }, { line: [6], speaker: 'K', say: T(`第 ${i} 层的 ${g[i][j]}：下面两条路是 ${a} 和 ${b}，选 ${Math.min(a, b)}，得 ${dp[j]}。`, `${g[i][j]} on row ${i}: the two paths below cost ${a} and ${b}; take ${Math.min(a, b)} for ${dp[j]}.`) })
    }
  }
  S(-1, {}, { 0: 'add' }, { line: 7, speaker: 'K', mood: 'happy', say: T(`山顶的值就是最小路径和。答案 = ${dp[0]}。`, `The value at the top is the minimum path sum. Answer = ${dp[0]}.`) })
  return steps
}
