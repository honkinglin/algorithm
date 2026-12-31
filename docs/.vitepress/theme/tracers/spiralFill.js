// Leetcode 59 · 螺旋矩阵 II
// 故事：小蜗牛从左上角出发，撞墙或撞到走过的格子就右转。
import { makeRecorder, only } from './_kit.js'
import { gridTable } from './_cells.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def generateMatrix(self, n: int) -> List[List[int]]:
        grid = [[0] * n for _ in range(n)]
        r, c, dr, dc = 0, 0, 0, 1
        for v in range(1, n * n + 1):
            grid[r][c] = v
            nr, nc = r + dr, c + dc
            if not (0 <= nr < n and 0 <= nc < n) or grid[nr][nc]:
                dr, dc = dc, -dr
                nr, nc = r + dr, c + dc
            r, c = nr, nc
        return grid
`

export function trace({ n = 3 } = {}) {
  n = Number(n)
  if (!Number.isInteger(n) || n < 1 || n > 4) return only([], T('请输入 1 到 4 的整数。', 'Enter an integer from 1 to 4.'))
  const { steps, snap } = makeRecorder([])
  const g = Array.from({ length: n }, () => Array(n).fill(0))
  let [r, c, dr, dc] = [0, 0, 0, 1]
  const S = (now, o) => snap({ cells: [], table: gridTable(g, (i, j) => (now && now[0] === i && now[1] === j ? 'probe' : g[i][j] ? 'add' : null), (v) => (v ? String(v) : ' ')), ...o })
  const dirName = () => (dc === 1 ? T('右', 'right') : dr === 1 ? T('下', 'down') : dc === -1 ? T('左', 'left') : T('上', 'up'))
  S(null, { line: [3, 4], speaker: 'K', say: T('空棋盘，从左上角出发，先向右走。', 'An empty board: start top left, heading right.') })
  for (let v = 1; v <= n * n; v++) {
    g[r][c] = v
    let [nr, nc] = [r + dr, c + dc]
    let turned = false
    if (v < n * n && (nr < 0 || nr >= n || nc < 0 || nc >= n || g[nr][nc])) {
      ;[dr, dc] = [dc, -dr]
      ;[nr, nc] = [r + dr, c + dc]
      turned = true
    }
    S([r, c], { line: turned ? [8, 9, 10] : [6, 7, 11], speaker: 'K', say: turned ? T(`填 ${v}。前面走不通，右转朝${dirName()}。`, `Write ${v}. The way is blocked: turn right, now heading ${dirName()}.`) : T(`填 ${v}。`, `Write ${v}.`), vars: [{ name: 'v', value: v }] })
    ;[r, c] = [nr, nc]
  }
  S(null, { line: 12, speaker: 'K', mood: 'happy', say: T(`填满了。答案 = ${JSON.stringify(g)}。`, `The board is full. Answer = ${JSON.stringify(g)}.`) })
  return steps
}
