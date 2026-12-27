// Leetcode 417 · 太平洋大西洋水流问题
// 故事：让海水倒着往高处爬，两片海都爬得到的格子就是答案。
import { makeRecorder, only } from './_kit.js'
import { toGrid, rect, gridTable } from './_cells.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def pacificAtlantic(self, h: List[List[int]]) -> List[List[int]]:
        m, n = len(h), len(h[0])
        def climb(start):
            seen, q = set(start), list(start)
            for r, c in q:
                for x, y in ((r+1, c), (r-1, c), (r, c+1), (r, c-1)):
                    if 0 <= x < m and 0 <= y < n and (x, y) not in seen and h[x][y] >= h[r][c]:
                        seen.add((x, y))
                        q.append((x, y))
            return seen
        p = climb([(r, 0) for r in range(m)] + [(0, c) for c in range(n)])
        a = climb([(r, n-1) for r in range(m)] + [(m-1, c) for c in range(n)])
        return [[r, c] for r, c in sorted(p & a)]
`

export function trace({ heights = '' } = {}) {
  const h = toGrid(heights)
  if (!rect(h, 5, 5)) return only([], T('请输入最多 5×5 的网格，行之间用分号，如 1,2,2;3,2,3。', 'Enter a grid of at most 5×5, rows separated by semicolons, e.g. 1,2,2;3,2,3.'))
  const m = h.length
  const n = h[0].length
  const { steps, snap } = makeRecorder([])
  const P = new Set()
  const A = new Set()
  const key = (r, c) => r * n + c
  const mark = (r, c) => {
    const p = P.has(key(r, c))
    const a = A.has(key(r, c))
    return p && a ? 'add' : p ? 'probe' : a ? 'warn' : null
  }
  const S = (o) => snap({ cells: [], table: gridTable(h, mark), vars: [{ name: T('太平洋到达', 'Pacific reaches'), value: P.size }, { name: T('大西洋到达', 'Atlantic reaches'), value: A.size }], ...o })
  S({ line: 3, speaker: 'K', say: T('左边和上边是太平洋，右边和下边是大西洋。水往低处流，我们反过来：从海边往不低于自己的格子爬。', 'The Pacific touches the left and top edges, the Atlantic the right and bottom. Water flows down, so we climb in reverse: from each shore to cells that are not lower.') })
  const climb = (seen, start, name, line) => {
    let front = []
    for (const [r, c] of start) if (!seen.has(key(r, c))) { seen.add(key(r, c)); front.push([r, c]) }
    S({ line, speaker: 'K', say: T(`${name}：岸边的 ${front.length} 格直接连通。`, `${name}: the ${front.length} shore cells are connected.`) })
    while (front.length) {
      const next = []
      for (const [r, c] of front) for (const [x, y] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
        if (x >= 0 && x < m && y >= 0 && y < n && !seen.has(key(x, y)) && h[x][y] >= h[r][c]) { seen.add(key(x, y)); next.push([x, y]) }
      }
      if (next.length) S({ line: [8, 9, 10], speaker: 'K', say: T(`${name}往上爬一层，新到 ${next.map(([x, y]) => `(${x},${y})`).join(' ')}。`, `${name} climbs one layer, reaching ${next.map(([x, y]) => `(${x},${y})`).join(' ')}.`) })
      front = next
    }
  }
  const left = []
  const right = []
  for (let r = 0; r < m; r++) { left.push([r, 0]); right.push([r, n - 1]) }
  for (let c = 0; c < n; c++) { left.push([0, c]); right.push([m - 1, c]) }
  climb(P, left, T('太平洋', 'Pacific'), 12)
  climb(A, right, T('大西洋', 'Atlantic'), 13)
  const ans = []
  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) if (P.has(key(r, c)) && A.has(key(r, c))) ans.push([r, c])
  S({ line: 14, speaker: 'K', mood: 'happy', say: T(`两次都到过的格子（绿色）能流向两片海。答案 = ${JSON.stringify(ans)}。`, `Cells reached both times (green) drain into both oceans. Answer = ${JSON.stringify(ans)}.`) })
  return steps
}
