// Leetcode 694 · 不同岛屿的数量
// 故事：给每座岛画形状速写：以第一块地为原点记下其余地块的位置，形状相同速写就相同。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

// 网格画成 TableStage
const toGrid = (v) => (Array.isArray(v) ? v.map((r) => r.map(Number)) : String(v ?? '').split(/[;；|/]/).map((r) => (r.match(/\d/g) || []).map(Number)).filter((r) => r.length))
const gridTable = (g, mark) => ({ cols: g[0].map((_, j) => j), rows: g.map((r, i) => ({ label: String(i), cells: r.map(String), marks: Object.fromEntries(r.map((_, j) => [j, mark(i, j)]).filter((e) => e[1])) })) })

export const code = `class Solution:
    def numDistinctIslands(self, grid: List[List[int]]) -> int:
        m, n = len(grid), len(grid[0])
        seen = set()
        shapes = set()
        for i in range(m):
            for j in range(n):
                if grid[i][j] and (i, j) not in seen:
                    shape = []
                    stack = [(i, j)]
                    seen.add((i, j))
                    while stack:
                        r, c = stack.pop()
                        shape.append((r - i, c - j))
                        for x, y in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                            if 0 <= x < m and 0 <= y < n and grid[x][y] and (x, y) not in seen:
                                seen.add((x, y))
                                stack.append((x, y))
                    shapes.add(tuple(sorted(shape)))
        return len(shapes)
`

export function trace({ grid = [] } = {}) {
  const g = toGrid(grid)
  const m = g.length
  const n = g[0]?.length ?? 0
  if (!n || m > 5 || n > 6 || g.some((r) => r.length !== n || r.some((v) => v !== 0 && v !== 1))) return only([], T('输入 0/1 网格（最多 5 行 6 列），用分号换行。', 'Enter a 0/1 grid of at most 5 by 6, rows separated by semicolons.'))
  const { steps, snap } = makeRecorder([])
  const seen = new Set()
  const shapes = []
  const S = (now, o) => snap({ cells: [], table: gridTable(g, (r, c) => (now.some(([a, b]) => a === r && b === c) ? 'probe' : seen.has(`${r},${c}`) ? 'add' : null)), stack: { type: 'queue', items: shapes.map((s, i) => `#${i + 1}:${s.split(' ').length}${T('格', 'c')}`), label: T('形状', 'shapes') }, ...o })
  S([], { line: [3, 4, 5], speaker: 'K', say: T('1 是陆地。每找到一座岛，就记下各地块相对第一块的偏移。', '1 is land. For each island found, record every cell as an offset from its first cell.') })
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (!g[i][j] || seen.has(`${i},${j}`)) continue
      const cells = []
      const st = [[i, j]]
      seen.add(`${i},${j}`)
      while (st.length) {
        const [r, c] = st.pop()
        cells.push([r, c])
        for (const [x, y] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
          if (x >= 0 && x < m && y >= 0 && y < n && g[x][y] && !seen.has(`${x},${y}`)) { seen.add(`${x},${y}`); st.push([x, y]) }
        }
      }
      const sig = cells.map(([r, c]) => [r - i, c - j]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(([a, b]) => `(${a},${b})`).join(' ')
      const dup = shapes.includes(sig)
      if (!dup) shapes.push(sig)
      S(cells, { line: [8, 9, 12, 13, 14, 19], speaker: 'K', mood: dup ? 'calm' : 'happy', say: dup ? T(`从 (${i},${j}) 找到一座岛，形状 ${sig} 以前见过，不重复计数。`, `An island from (${i},${j}) has shape ${sig}, seen before, so it is not counted again.`) : T(`从 (${i},${j}) 找到一座新形状的岛：${sig}。`, `A new shape from (${i},${j}): ${sig}.`) })
    }
  }
  S([], { line: 20, speaker: 'K', mood: 'happy', say: T(`不同形状的个数。答案 = ${shapes.length}。`, `The number of distinct shapes. Answer = ${shapes.length}.`) })
  return steps
}
