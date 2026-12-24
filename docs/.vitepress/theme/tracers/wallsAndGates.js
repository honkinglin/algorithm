// Leetcode 286 · 墙与门
// 故事：所有的门同时向外走，每个空房间第一次被走到时，步数就是离最近门的距离。
import { makeRecorder, only } from './_kit.js'
import { rect, gridTable } from './_cells.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def wallsAndGates(self, rooms: List[List[int]]) -> List[List[int]]:
        INF = 2147483647
        m, n = len(rooms), len(rooms[0])
        q = deque((i, j) for i in range(m) for j in range(n) if rooms[i][j] == 0)
        while q:
            r, c = q.popleft()
            for x, y in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if 0 <= x < m and 0 <= y < n and rooms[x][y] == INF:
                    rooms[x][y] = rooms[r][c] + 1
                    q.append((x, y))
        return rooms
`

const INF = 2147483647
// -1 墙，0 门，I 空房间
const parse = (v) => (Array.isArray(v) ? v.map((r) => [...r]) : String(v ?? '').split(/[;；]/).map((r) => (r.match(/-1|0|I/gi) || []).map((x) => (x.toUpperCase() === 'I' ? INF : Number(x)))).filter((r) => r.length))

export function trace({ rooms = [] } = {}) {
  const g = parse(rooms)
  if (!rect(g, 5, 6) || g.some((r) => r.some((v) => v !== -1 && v !== 0 && v !== INF))) return only([], T('用 -1（墙）、0（门）、I（空房间）写网格，如 I,-1,0;I,I,I（最多 5 行 6 列）。', 'Write the grid with -1 (wall), 0 (gate) and I (empty room), e.g. I,-1,0;I,I,I, at most 5 by 6.'))
  const m = g.length
  const n = g[0].length
  const { steps, snap } = makeRecorder([])
  const S = (now, o) => snap({ cells: [], table: gridTable(g, (r, c) => (now.some(([a, b]) => a === r && b === c) ? 'probe' : g[r][c] === 0 ? 'add' : g[r][c] === -1 ? 'conflict' : null), (v) => (v === INF ? '∞' : v === -1 ? '#' : String(v))), ...o })
  let layer = []
  g.forEach((r, i) => r.forEach((v, j) => { if (v === 0) layer.push([i, j]) }))
  S(layer, { line: [3, 4, 5], speaker: 'K', say: T('# 是墙，0 是门，∞ 是还不知道距离的房间。所有门一起出发。', '# is a wall, 0 a gate and ∞ a room with unknown distance. All gates start together.') })
  let d = 0
  while (layer.length) {
    const next = []
    for (const [r, c] of layer) {
      for (const [x, y] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
        if (x >= 0 && x < m && y >= 0 && y < n && g[x][y] === INF) { g[x][y] = d + 1; next.push([x, y]) }
      }
    }
    d++
    layer = next
    if (next.length) S(next, { line: [6, 7, 8, 9, 10, 11], speaker: 'K', say: T(`向外走一步：${next.length} 个房间第一次被走到，距离 ${d}。`, `One step outward: ${next.length} room${next.length === 1 ? ' is' : 's are'} reached for the first time, distance ${d}.`) })
  }
  const out = JSON.stringify(g)
  S([], { line: 12, speaker: 'K', mood: 'happy', say: T(`走不到的房间保持 ∞。答案 = ${out}。`, `Unreachable rooms stay ∞. Answer = ${out}.`) })
  return steps
}
