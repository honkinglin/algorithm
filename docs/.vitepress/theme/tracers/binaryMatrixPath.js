// Leetcode 1091 · 二进制矩阵中的最短路径
// 故事：八个方向都能走，从左上到右下，水波第一次碰到终点就是最短。
import { makeRecorder, only } from './_kit.js'
import { toBits, rect, gridTable } from './_cells.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def shortestPathBinaryMatrix(self, grid: List[List[int]]) -> int:
        n = len(grid)
        if grid[0][0] or grid[n - 1][n - 1]:
            return -1
        q = deque([(0, 0, 1)])
        seen = {(0, 0)}
        while q:
            r, c, d = q.popleft()
            if r == c == n - 1:
                return d
            for x in (r - 1, r, r + 1):
                for y in (c - 1, c, c + 1):
                    if 0 <= x < n and 0 <= y < n and not grid[x][y] and (x, y) not in seen:
                        seen.add((x, y))
                        q.append((x, y, d + 1))
        return -1
`

export function trace({ grid = [] } = {}) {
  const g = toBits(grid)
  const n = g.length
  if (!rect(g, 6, 6) || g[0].length !== n) return only([], T('请输入 0/1 方阵（最多 6×6），用分号换行。', 'Enter a square 0/1 grid of at most 6 by 6, rows separated by semicolons.'))
  const { steps, snap } = makeRecorder([])
  const dist = g.map((r) => r.map(() => 0))
  const S = (now, o) => snap({ cells: [], table: gridTable(g, (r, c) => (now.some(([a, b]) => a === r && b === c) ? 'probe' : dist[r][c] ? 'add' : g[r][c] ? 'conflict' : null), (v, r, c) => (dist[r][c] ? String(dist[r][c]) : v ? '#' : '·')), ...o })
  if (g[0][0] || g[n - 1][n - 1]) {
    S([], { line: [4, 5], speaker: 'K', mood: 'surprised', say: T('起点或终点是墙，没法走。答案 = -1。', 'The start or the end is blocked. Answer = -1.') })
    return steps
  }
  let layer = [[0, 0]]
  dist[0][0] = 1
  S(layer, { line: [6, 7], speaker: 'K', say: T('# 是墙。从左上角出发，格子里写的是到这里经过的格子数。', '# is a wall. Start at the top left; each number counts the cells on the path so far.') })
  let d = 1
  while (layer.length) {
    if (dist[n - 1][n - 1]) {
      S([[n - 1, n - 1]], { line: [10, 11], speaker: 'K', mood: 'happy', say: T(`终点第一次被碰到，路径长度 ${dist[n - 1][n - 1]}。答案 = ${dist[n - 1][n - 1]}。`, `The end is reached for the first time with length ${dist[n - 1][n - 1]}. Answer = ${dist[n - 1][n - 1]}.`) })
      return steps
    }
    const next = []
    for (const [r, c] of layer) {
      for (const x of [r - 1, r, r + 1]) {
        for (const y of [c - 1, c, c + 1]) {
          if (x >= 0 && x < n && y >= 0 && y < n && !g[x][y] && !dist[x][y]) { dist[x][y] = d + 1; next.push([x, y]) }
        }
      }
    }
    d++
    layer = next
    if (next.length) S(next, { line: [12, 13, 14, 15, 16], speaker: 'K', say: T(`向八个方向扩一圈：新到 ${next.length} 格，长度 ${d}。`, `Spread in eight directions: ${next.length} new cell${next.length === 1 ? '' : 's'} at length ${d}.`) })
  }
  S([], { line: 17, speaker: 'K', mood: 'surprised', say: T('水波停了也没到终点。答案 = -1。', 'The ripple stopped before the end. Answer = -1.') })
  return steps
}
