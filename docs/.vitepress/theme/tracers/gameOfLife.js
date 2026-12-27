// Leetcode 289 · 生命游戏
// 故事：小区住户同时换班：先在门上贴明天的安排，最后一起执行。
import { makeRecorder, only } from './_kit.js'
import { toBits, rect } from './_cells.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def gameOfLife(self, board: List[List[int]]) -> None:
        m, n = len(board), len(board[0])
        for i in range(m):
            for j in range(n):
                live = 0
                for x in range(max(i - 1, 0), min(i + 2, m)):
                    for y in range(max(j - 1, 0), min(j + 2, n)):
                        live += board[x][y] & 1
                live -= board[i][j] & 1
                if live == 3 or (board[i][j] & 1 and live == 2):
                    board[i][j] |= 2
        for i in range(m):
            for j in range(n):
                board[i][j] >>= 1
`

export function trace({ board = [] } = {}) {
  const g = toBits(board)
  if (!rect(g, 4, 5)) return only([], T('请输入 0/1 网格，分号分行，最多 4 行 5 列。', 'Enter a 0/1 grid, rows separated by semicolons, at most 4 by 5.'))
  const { steps, snap } = makeRecorder([])
  const m = g.length
  const n = g[0].length
  const S = (marks, o) => snap({ cells: [], table: { cols: g[0].map((_, j) => j), rows: g.map((r, i) => ({ label: String(i), cells: r.map(String), marks: marks(i) })) }, ...o })
  S(() => ({}), { line: [3], speaker: 'K', say: T('1 是活细胞。所有格子要同时变化，所以先把明天的状态记在第 2 个二进制位上（值加 2）。', '1 is a live cell. All cells change at once, so store tomorrow in the second bit (add 2).') })
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      let live = 0
      const around = {}
      for (let x = Math.max(i - 1, 0); x < Math.min(i + 2, m); x++) {
        for (let y = Math.max(j - 1, 0); y < Math.min(j + 2, n); y++) {
          live += g[x][y] & 1
          if (x !== i || y !== j) (around[x] ??= {})[y] = 'ext'
        }
      }
      live -= g[i][j] & 1
      const now = g[i][j] & 1
      const next = live === 3 || (now && live === 2)
      if (next) g[i][j] |= 2
      S((r) => ({ ...around[r], ...(r === i ? { [j]: next ? 'add' : 'probe' } : {}) }), { line: next ? [10, 11, 12] : [10, 11], speaker: 'K', say: T(`(${i},${j}) 现在${now ? '活' : '死'}，周围活的有 ${live} 个，明天${next ? '活' : '死'}。`, `(${i},${j}) is ${now ? 'alive' : 'dead'} with ${live} live neighbours, so tomorrow it is ${next ? 'alive' : 'dead'}.`) })
    }
  }
  for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) g[i][j] >>= 1
  const text = JSON.stringify(g)
  S(() => ({}), { line: [13, 14, 15], speaker: 'K', mood: 'happy', say: T(`全部右移一位，一起换成明天。答案 = ${text}。`, `Shift every cell right once to switch to tomorrow. Answer = ${text}.`) })
  return steps
}
