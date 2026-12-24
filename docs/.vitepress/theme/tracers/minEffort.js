// Leetcode 1631 · 最小体力消耗路径
// 故事：爬山看的是路上最陡的那一步：每次先走目前「最陡处最缓」的格子。
import { makeRecorder, only } from './_kit.js'
import { toGrid, rect, gridTable } from './_cells.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def minimumEffortPath(self, heights: List[List[int]]) -> int:
        m, n = len(heights), len(heights[0])
        heap = [(0, 0, 0)]
        seen = set()
        while heap:
            e, r, c = heapq.heappop(heap)
            if (r, c) in seen:
                continue
            seen.add((r, c))
            if r == m - 1 and c == n - 1:
                return e
            for x, y in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if 0 <= x < m and 0 <= y < n and (x, y) not in seen:
                    step = abs(heights[x][y] - heights[r][c])
                    heapq.heappush(heap, (max(e, step), x, y))
`

export function trace({ heights = [] } = {}) {
  const g = toGrid(heights)
  if (!rect(g, 4, 5)) return only([], T('请输入高度网格（最多 4 行 5 列），同一行用逗号，行之间用分号。', 'Enter a height grid of at most 4 by 5: commas within a row, semicolons between rows.'))
  const m = g.length
  const n = g[0].length
  const { steps, snap } = makeRecorder([])
  const heap = [[0, 0, 0]]
  const seen = new Map()
  const S = (hot, o) => snap({ cells: [], table: gridTable(g, (r, c) => (hot && hot[0] === r && hot[1] === c ? 'probe' : seen.has(`${r},${c}`) ? 'add' : null)), ...o })
  S(null, { line: [3, 4, 5], speaker: 'K', say: T('体力消耗 = 路径上相邻两格高度差的最大值。要让这个最大值尽量小。', 'The effort of a path is its largest height difference between neighbours. Make it as small as possible.') })
  while (heap.length) {
    heap.sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2])
    const [e, r, c] = heap.shift()
    if (seen.has(`${r},${c}`)) continue
    seen.set(`${r},${c}`, e)
    if (r === m - 1 && c === n - 1) {
      S([r, c], { line: [11, 12], speaker: 'K', mood: 'happy', say: T(`到终点了，一路上最陡的一步是 ${e}。答案 = ${e}。`, `We reached the end; the steepest step on the way is ${e}. Answer = ${e}.`) })
      return steps
    }
    for (const [x, y] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
      if (x >= 0 && x < m && y >= 0 && y < n && !seen.has(`${x},${y}`)) heap.push([Math.max(e, Math.abs(g[x][y] - g[r][c])), x, y])
    }
    S([r, c], { line: [7, 10, 13, 14, 15, 16], speaker: 'K', say: T(`确定 (${r},${c})：走到它最少要 ${e} 的体力，再看看它的邻居。`, `Settle (${r},${c}): reaching it needs effort ${e}; now look at its neighbours.`) })
  }
  return steps
}
