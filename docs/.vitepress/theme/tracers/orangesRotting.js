// Leetcode 994 · 腐烂的橘子
// 故事：坏橘子一分钟传染身边一圈。所有坏橘子同时开始，一圈一圈往外扩（多源 BFS）。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def orangesRotting(self, grid: List[List[int]]) -> int:
        rows, cols = len(grid), len(grid[0])
        q = [(r, c) for r in range(rows) for c in range(cols) if grid[r][c] == 2]
        fresh = sum(row.count(1) for row in grid)
        minutes = 0
        while q and fresh:
            nxt = []
            for r, c in q:
                for x, y in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                    if 0 <= x < rows and 0 <= y < cols and grid[x][y] == 1:
                        grid[x][y] = 2
                        fresh -= 1
                        nxt.append((x, y))
            q = nxt
            minutes += 1
        return -1 if fresh else minutes
`

const parse = (v) => (Array.isArray(v) ? v.map((r) => [...r]) : String(v).split(/[;；|/]/).map((r) => (r.match(/[012]/g) || []).map(Number)).filter((r) => r.length))

export function trace({ grid = [] } = {}) {
  const g = parse(grid)
  if (!g.length || g.some((r) => r.length !== g[0].length)) return only([], T('每行个数要一样，行之间用分号隔开，如 211;110;011。', 'Rows need equal length, separated by semicolons, e.g. 211;110;011.'))
  if (g.length > 5 || g[0].length > 6) return only([], T('最多 5 行 6 列。', 'At most 5 rows and 6 columns.'))
  const m = g.length
  const n = g[0].length
  const { steps, snap } = makeRecorder([])
  let q = []
  let fresh = 0
  g.forEach((row, r) => row.forEach((v, c) => { if (v === 2) q.push([r, c]); if (v === 1) fresh++ }))
  let minutes = 0
  const table = (news = []) => {
    const marks = g.map((row) => Object.fromEntries(row.map((v, c) => [c, v === 2 ? 'conflict' : v === 1 ? 'add' : null]).filter((e) => e[1])))
    for (const [r, c] of news) marks[r][c] = 'probe'
    return { cols: Array.from({ length: n }, (_, c) => c), rows: g.map((row, r) => ({ label: T(`行 ${r}`, `Row ${r}`), cells: [...row], marks: marks[r] })) }
  }
  const S = (news, o) => snap({ cells: [], table: table(news), vars: [{ name: 'minutes', value: minutes }, { name: 'fresh', value: fresh }], ...o })
  S([], { line: [4, 5, 6], speaker: 'K', say: T(`0 空格，1 新鲜橘子（绿），2 坏橘子（红）。一开始有 ${q.length} 个坏的、${fresh} 个新鲜的。所有坏橘子一起放进队列。`, `0 is empty, 1 a fresh orange (green), 2 a rotten one (red). There are ${q.length} rotten and ${fresh} fresh. All rotten ones go into the queue together.`) })
  while (q.length && fresh) {
    const nxt = []
    for (const [r, c] of q) for (const [x, y] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) if (x >= 0 && x < m && y >= 0 && y < n && g[x][y] === 1) { g[x][y] = 2; fresh--; nxt.push([x, y]) }
    q = nxt
    minutes++
    const list = nxt.map(([x, y]) => `(${x},${y})`).join(' ')
    S(nxt, { line: [7, 8, 9, 10, 11, 12, 13, 14, 15, 16], speaker: 'K', mood: nxt.length ? 'surprised' : 'calm', say: nxt.length ? T(`第 ${minutes} 分钟：这一圈传染了 ${list}（橙色），还剩 ${fresh} 个新鲜的。下一分钟只从它们继续传。`, `Minute ${minutes}: this ring infects ${list} (orange), ${fresh} fresh left. The next minute spreads only from these.`) : T(`第 ${minutes} 分钟：身边已经没有能传染的橘子了。`, `Minute ${minutes}: there is nothing left nearby to infect.`) })
  }
  const ans = fresh ? -1 : minutes
  S([], { line: 17, speaker: 'K', mood: fresh ? 'surprised' : 'happy', say: fresh ? T(`还有 ${fresh} 个橘子被隔开，永远传不到。答案 = -1。`, `${fresh} orange${fresh > 1 ? 's are' : ' is'} cut off and can never rot. Answer = -1.`) : T(`没有新鲜橘子了。答案 = ${ans}。`, `No fresh oranges remain. Answer = ${ans}.`) })
  return steps
}
