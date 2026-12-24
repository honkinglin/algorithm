// Leetcode 542 · 01 矩阵
// 故事：所有的 0 同时开始漫水，每个格子第一次被淹到的时刻，就是它离最近的 0 的距离。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def updateMatrix(self, mat: List[List[int]]) -> List[List[int]]:
        m, n = len(mat), len(mat[0])
        dist = [[0 if x == 0 else -1 for x in row] for row in mat]
        q = deque((i, j) for i in range(m) for j in range(n) if mat[i][j] == 0)
        while q:
            r, c = q.popleft()
            for x, y in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if 0 <= x < m and 0 <= y < n and dist[x][y] < 0:
                    dist[x][y] = dist[r][c] + 1
                    q.append((x, y))
        return dist
`

const parse = (v) => (Array.isArray(v) ? v : String(v ?? '').split(/[;；|/]/).map((r) => (r.match(/[01]/g) || []).map(Number)).filter((r) => r.length))

export function trace({ mat = [] } = {}) {
  const g = parse(mat)
  const m = g.length
  const n = g[0]?.length ?? 0
  if (!n || m > 5 || n > 6 || g.some((r) => r.length !== n) || !g.flat().includes(0)) return only([], T('请输入由 0 和 1 组成的矩阵（至少有一个 0，最多 5 行 6 列，用分号换行）。', 'Enter a matrix of 0s and 1s with at least one 0, at most 5 by 6, rows separated by semicolons.'))
  const { steps, snap } = makeRecorder([])
  const dist = g.map((r) => r.map((x) => (x === 0 ? 0 : -1)))
  const S = (now, o) => snap({
    cells: [],
    table: { cols: g[0].map((_, j) => j), rows: dist.map((r, i) => ({ label: String(i), cells: r.map((v) => (v < 0 ? '' : String(v))), marks: Object.fromEntries(r.map((v, j) => [j, now.some(([a, b]) => a === i && b === j) ? 'probe' : v === 0 ? 'add' : null]).filter((e) => e[1])) })) },
    ...o,
  })
  let layer = []
  g.forEach((r, i) => r.forEach((x, j) => { if (x === 0) layer.push([i, j]) }))
  S(layer, { line: [4, 5], speaker: 'K', say: T(`${layer.length} 个 0 全部先进队列，它们的距离是 0。其余格子还不知道。`, `All ${layer.length} zeros enter the queue with distance 0. The other cells are unknown.`) })
  let d = 0
  while (layer.length) {
    const next = []
    for (const [r, c] of layer) {
      for (const [x, y] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
        if (x >= 0 && x < m && y >= 0 && y < n && dist[x][y] < 0) {
          dist[x][y] = d + 1
          next.push([x, y])
        }
      }
    }
    d++
    layer = next
    if (next.length) S(next, { line: [6, 7, 8, 9, 10, 11], speaker: 'K', say: T(`向外扩一圈：新淹到 ${next.length} 个格子，距离都是 ${d}。`, `Spread one ring outward: ${next.length} new cell${next.length === 1 ? '' : 's'}, all at distance ${d}.`) })
  }
  const out = JSON.stringify(dist)
  S([], { line: 12, speaker: 'K', mood: 'happy', say: T(`每个格子都有距离了。答案 = ${out}。`, `Every cell has its distance. Answer = ${out}.`) })
  return steps
}
