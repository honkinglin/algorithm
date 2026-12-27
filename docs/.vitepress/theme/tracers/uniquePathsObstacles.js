// Leetcode 63 · 不同路径 II
// 故事：数有多少条路能到每个路口；路口被堵住，就记 0。
import { makeRecorder, only } from './_kit.js'
import { toBits, rect } from './_cells.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def uniquePathsWithObstacles(self, obstacleGrid: List[List[int]]) -> int:
        n = len(obstacleGrid[0])
        dp = [0] * n
        dp[0] = 1
        for row in obstacleGrid:
            for j in range(n):
                if row[j] == 1:
                    dp[j] = 0
                elif j > 0:
                    dp[j] += dp[j - 1]
        return dp[-1]
`

export function trace({ grid = [] } = {}) {
  const g = toBits(grid)
  if (!rect(g, 4, 5)) return only([], T('请输入 0/1 网格（1 是障碍），分号分行，最多 4 行 5 列。', 'Enter a 0/1 grid (1 is an obstacle), rows separated by semicolons, at most 4 by 5.'))
  const { steps, snap } = makeRecorder([])
  const n = g[0].length
  const dp = Array(n).fill(0)
  dp[0] = 1
  const S = (row, hot, dmarks, o) => snap({ cells: [], table: { cols: dp.map((_, j) => j), rows: [...g.map((r, i) => ({ label: String(i), cells: r.map((v) => (v ? '✕' : '·')), marks: Object.fromEntries(r.map((v, j) => [j, i === row && j === hot ? 'probe' : v ? 'conflict' : null]).filter((e) => e[1])) })), { label: 'dp', cells: dp.map(String), marks: dmarks }] }, ...o })
  S(-1, -1, { 0: 'add' }, { line: [4, 5], speaker: 'K', say: T('dp[j] 是走到当前行第 j 列的路数。起点先记 1。', 'dp[j] counts the ways to reach column j of the current row. The start gets 1.') })
  g.forEach((r, i) => {
    for (let j = 0; j < n; j++) {
      const up = dp[j]
      const left = j > 0 ? dp[j - 1] : 0
      if (r[j]) {
        dp[j] = 0
        S(i, j, { [j]: 'conflict' }, { line: [8, 9], speaker: 'K', mood: 'surprised', say: T(`(${i},${j}) 是障碍，路数记 0。`, `(${i},${j}) is blocked, so it gets 0.`) })
      } else {
        if (j > 0) dp[j] += dp[j - 1]
        S(i, j, j > 0 ? { [j - 1]: 'warn', [j]: 'add' } : { [j]: 'add' }, { line: j > 0 ? [10, 11] : [8, 10], speaker: 'K', say: j > 0 ? T(`(${i},${j})：从上面来 ${up} 条，从左边来 ${left} 条，共 ${dp[j]}。`, `(${i},${j}): ${up} from above plus ${left} from the left makes ${dp[j]}.`) : T(`(${i},${j}) 在最左列，只能从上面来：${dp[j]}。`, `(${i},${j}) is in the first column, reachable only from above: ${dp[j]}.`) })
      }
    }
  })
  S(-1, -1, { [n - 1]: 'add' }, { line: 12, speaker: 'K', mood: 'happy', say: T(`终点的路数就是结果。答案 = ${dp[n - 1]}。`, `The count at the goal is the result. Answer = ${dp[n - 1]}.`) })
  return steps
}
