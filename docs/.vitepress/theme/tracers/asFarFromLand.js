// Leetcode 1162 · 地图分析
// 故事：所有陆地同时向海里涨潮，最后被淹到的那格离陆地最远。
import { makeRecorder, only } from './_kit.js'
import { toBits, rect, gridTable } from './_cells.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def maxDistance(self, grid: List[List[int]]) -> int:
        n = len(grid)
        q = deque((i, j) for i in range(n) for j in range(n) if grid[i][j])
        if not q or len(q) == n * n:
            return -1
        d = -1
        while q:
            for _ in range(len(q)):
                r, c = q.popleft()
                for x, y in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                    if 0 <= x < n and 0 <= y < n and not grid[x][y]:
                        grid[x][y] = 1
                        q.append((x, y))
            d += 1
        return d
`

export function trace({ grid = [] } = {}) {
  const g = toBits(grid)
  const n = g.length
  if (!rect(g, 6, 6) || g[0].length !== n) return only([], T('请输入 0/1 方阵（最多 6×6），用分号换行。', 'Enter a square 0/1 grid of at most 6 by 6, rows separated by semicolons.'))
  const { steps, snap } = makeRecorder([])
  const dist = g.map((r) => r.map((v) => (v ? 0 : -1)))
  const S = (now, o) => snap({ cells: [], table: gridTable(g, (r, c) => (now.some(([a, b]) => a === r && b === c) ? 'probe' : g[r][c] ? 'add' : null), (v, r, c) => (dist[r][c] < 0 ? '~' : String(dist[r][c]))), ...o })
  let layer = []
  g.forEach((r, i) => r.forEach((v, j) => { if (v) layer.push([i, j]) }))
  if (!layer.length || layer.length === n * n) {
    S([], { line: [5, 6], speaker: 'K', mood: 'surprised', say: T('地图全是陆地或全是海，没有意义。答案 = -1。', 'The map is all land or all water. Answer = -1.') })
    return steps
  }
  S(layer, { line: [3, 4], speaker: 'K', say: T('0 是陆地（距离 0），~ 是还没算到的海。所有陆地一起出发。', 'Cells marked 0 are land (distance 0) and ~ is water not yet reached. All land starts together.') })
  let d = 0
  while (layer.length) {
    const next = []
    for (const [r, c] of layer) {
      for (const [x, y] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
        if (x >= 0 && x < n && y >= 0 && y < n && dist[x][y] < 0) { dist[x][y] = d + 1; next.push([x, y]) }
      }
    }
    if (!next.length) break
    d++
    layer = next
    S(next, { line: [9, 10, 11, 12, 13, 14], speaker: 'K', say: T(`第 ${d} 波潮水淹到 ${next.length} 格海。`, `Wave ${d} floods ${next.length} water cell${next.length === 1 ? '' : 's'}.`) })
  }
  S(layer, { line: 16, speaker: 'K', mood: 'happy', say: T(`最后一波就是离陆地最远的海。答案 = ${d}。`, `The last wave is the water farthest from land. Answer = ${d}.`) })
  return steps
}
