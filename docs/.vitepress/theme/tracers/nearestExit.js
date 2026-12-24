// Leetcode 1926 · 迷宫中离入口最近的出口
// 故事：水从入口一圈圈漫开，第一个碰到的边缘空地就是最近的出口。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def nearestExit(self, maze: List[List[str]], entrance: List[int]) -> int:
        m, n = len(maze), len(maze[0])
        sr, sc = entrance
        q = deque([(sr, sc, 0)])
        maze[sr][sc] = '+'
        while q:
            r, c, d = q.popleft()
            for x, y in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if 0 <= x < m and 0 <= y < n and maze[x][y] == '.':
                    if x in (0, m - 1) or y in (0, n - 1):
                        return d + 1
                    maze[x][y] = '+'
                    q.append((x, y, d + 1))
        return -1
`

const parse = (v) => (Array.isArray(v) ? v.map((r) => [...r]) : String(v ?? '').split(/[;；|/]/).map((r) => r.match(/[.+]/g) || []).filter((r) => r.length))

export function trace({ maze = [], entrance = [] } = {}) {
  const g = parse(maze)
  const m = g.length
  const n = g[0]?.length ?? 0
  const [sr, sc] = entrance
  if (!n || m > 5 || n > 6 || g.some((r) => r.length !== n) || entrance.length !== 2 || g[sr]?.[sc] !== '.') return only([], T('迷宫由 . 和 + 组成（最多 5 行 6 列，用分号换行），entrance 要是一个空地的行、列。', 'The maze uses . and + (at most 5 by 6, rows separated by semicolons); entrance is the row and column of an empty cell.'))
  const { steps, snap } = makeRecorder([])
  const dist = g.map((r) => r.map(() => null))
  const S = (cur, queue, o) => snap({
    cells: [],
    table: { cols: g[0].map((_, j) => j), rows: g.map((r, i) => ({ label: String(i), cells: r.map((v, j) => (dist[i][j] === null ? v : String(dist[i][j]))), marks: Object.fromEntries(r.map((v, j) => [j, cur && cur[0] === i && cur[1] === j ? 'probe' : queue.some(([a, b]) => a === i && b === j) ? 'warn' : dist[i][j] !== null ? 'add' : v === '+' ? 'drop' : null]).filter((e) => e[1])) })) },
    ...o,
  })
  dist[sr][sc] = 0
  g[sr][sc] = '+'
  const q = [[sr, sc, 0]]
  S(null, q, { line: [4, 5, 6], speaker: 'K', say: T('. 是空地，+ 是墙。数字是离入口的步数。入口本身不算出口。', '. is open and + is a wall. Numbers are steps from the entrance, which itself is not an exit.') })
  while (q.length) {
    const [r, c, d] = q.shift()
    const added = []
    for (const [x, y] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
      if (x >= 0 && x < m && y >= 0 && y < n && g[x][y] === '.') {
        if (x === 0 || x === m - 1 || y === 0 || y === n - 1) {
          dist[x][y] = d + 1
          S([x, y], q, { line: [10, 11, 12], speaker: 'K', mood: 'happy', say: T(`从 (${r},${c}) 走到边缘空地 (${x},${y})，这是最近的出口。答案 = ${d + 1}。`, `From (${r},${c}) we reach the open border cell (${x},${y}), the nearest exit. Answer = ${d + 1}.`) })
          return steps
        }
        g[x][y] = '+'
        dist[x][y] = d + 1
        q.push([x, y, d + 1])
        added.push(`(${x},${y})`)
      }
    }
    S([r, c], q, { line: added.length ? [8, 9, 13, 14] : [8, 9], speaker: 'K', say: added.length ? T(`从 (${r},${c}) 扩出 ${added.join('、')}，步数 ${d + 1}。`, `From (${r},${c}) spread to ${added.join(', ')}, ${d + 1} step${d ? 's' : ''} away.`) : T(`(${r},${c}) 周围没有新的空地。`, `(${r},${c}) has no new open neighbour.`) })
  }
  S(null, q, { line: 15, speaker: 'K', mood: 'surprised', say: T('队列空了也没碰到出口。答案 = -1。', 'The queue is empty and no exit was reached. Answer = -1.') })
  return steps
}
