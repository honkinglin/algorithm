// Leetcode 1254 · 统计封闭岛屿的数目
// 故事：靠着地图边的岛逃得掉，不算；只有被海团团围住的岛才算。
import { makeRecorder, only } from './_kit.js'
import { toBits, rect, gridTable } from './_cells.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def closedIsland(self, grid: List[List[int]]) -> int:
        m, n = len(grid), len(grid[0])
        def sink(r, c):
            if not (0 <= r < m and 0 <= c < n):
                return False
            if grid[r][c]:
                return True
            grid[r][c] = 1
            closed = True
            for x, y in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                closed = sink(x, y) and closed
            return closed
        return sum(sink(i, j) for i in range(m) for j in range(n) if not grid[i][j])
`

export function trace({ grid = [] } = {}) {
  const g = toBits(grid)
  if (!rect(g, 5, 7)) return only([], T('请输入 0/1 网格（最多 5 行 7 列），用分号换行。', 'Enter a 0/1 grid of at most 5 by 7, rows separated by semicolons.'))
  const m = g.length
  const n = g[0].length
  const { steps, snap } = makeRecorder([])
  const state = g.map((r) => r.map(() => null))
  let count = 0
  const S = (o) => snap({ cells: [], table: gridTable(g, (r, c) => state[r][c], (v, r, c) => (state[r][c] ? (state[r][c] === 'add' ? '✓' : '✗') : String(v))), vars: [{ name: 'count', value: count }], ...o })
  S({ line: 3, speaker: 'K', say: T('注意这题里 0 是陆地，1 是水。逐个找陆地，整座岛一次看完。', 'Note that here 0 is land and 1 is water. Visit each island as a whole.') })
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (g[i][j] || state[i][j]) continue
      const cells = []
      let open = false
      const stack = [[i, j]]
      const seen = new Set([`${i},${j}`])
      while (stack.length) {
        const [r, c] = stack.pop()
        cells.push([r, c])
        for (const [x, y] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
          if (x < 0 || x >= m || y < 0 || y >= n) open = true
          else if (!g[x][y] && !seen.has(`${x},${y}`)) { seen.add(`${x},${y}`); stack.push([x, y]) }
        }
      }
      cells.forEach(([r, c]) => { state[r][c] = open ? 'drop' : 'add' })
      if (!open) count++
      S({ line: open ? [5, 6, 13] : [9, 10, 11, 12, 13], speaker: 'K', mood: open ? 'calm' : 'happy', say: open ? T(`从 (${i},${j}) 出发的岛碰到了地图边，不算封闭（✗）。`, `The island from (${i},${j}) touches the edge, so it is not closed (✗).`) : T(`从 (${i},${j}) 出发的岛四周全是水，算一座（✓）。`, `The island from (${i},${j}) is surrounded by water, so it counts (✓).`) })
    }
  }
  S({ line: 14, speaker: 'K', mood: 'happy', say: T(`所有陆地都看过了。答案 = ${count}。`, `All land has been visited. Answer = ${count}.`) })
  return steps
}
