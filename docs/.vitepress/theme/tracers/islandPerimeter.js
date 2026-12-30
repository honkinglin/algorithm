// Leetcode 463 · 岛屿的周长
// 故事：每块地自带 4 面篱笆，和邻居挨着的那道要拆掉两面。
import { makeRecorder, only } from './_kit.js'
import { toBits, rect, gridTable } from './_cells.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def islandPerimeter(self, grid: List[List[int]]) -> int:
        p = 0
        for r in range(len(grid)):
            for c in range(len(grid[0])):
                if grid[r][c]:
                    p += 4
                    if r and grid[r-1][c]:
                        p -= 2
                    if c and grid[r][c-1]:
                        p -= 2
        return p
`

export function trace({ grid = '' } = {}) {
  const g = toBits(grid)
  if (!rect(g, 5, 8)) return only([], T('请输入最多 5 行 8 列的 0/1 网格，如 010;111。', 'Enter a 0/1 grid of at most 5 rows and 8 columns, such as 010;111.'))
  const { steps, snap } = makeRecorder([])
  let p = 0
  const done = new Set()
  const S = (cur, near, o) => snap({ cells: [], table: gridTable(g, (i, j) => (cur && i === cur[0] && j === cur[1] ? 'probe' : near.some(([a, b]) => a === i && b === j) ? 'warn' : done.has(`${i},${j}`) ? 'add' : null)), vars: [{ name: 'p', value: p }], ...o })
  S(null, [], { line: 3, speaker: 'K', say: T('按行扫描。每块陆地先记 4 条边，再看上面和左边有没有陆地。', 'Scan row by row. Each land cell counts 4 edges, then look up and to the left for neighbors.') })
  for (let r = 0; r < g.length; r++) {
    for (let c = 0; c < g[0].length; c++) {
      if (!g[r][c]) continue
      const near = []
      if (r && g[r - 1][c]) near.push([r - 1, c])
      if (c && g[r][c - 1]) near.push([r, c - 1])
      p += 4 - 2 * near.length
      S([r, c], near, { line: near.length ? [7, 8, 9, 10, 11] : 7, speaker: 'K', say: near.length ? T(`(${r},${c}) 加 4；挨着 ${near.length} 个扫过的邻居，每条公共边减 2。现在 ${p}。`, `(${r},${c}) adds 4; it touches ${near.length} earlier neighbor(s), minus 2 per shared edge. Now ${p}.`) : T(`(${r},${c}) 上面和左边都没有陆地，加 4。现在 ${p}。`, `(${r},${c}) has no land above or to the left: add 4. Now ${p}.`) })
      done.add(`${r},${c}`)
    }
  }
  S(null, [], { line: 12, speaker: 'K', mood: 'happy', say: T(`扫描完毕。答案 = ${p}。`, `Scan complete. Answer = ${p}.`) })
  return steps
}
