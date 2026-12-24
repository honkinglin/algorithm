// Leetcode 130 · 被围绕的区域
// 故事：靠海的地不会被围住：先从边上的 O 出发插旗，没插到旗的 O 全部改成 X。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def solve(self, board: List[List[str]]) -> None:
        m, n = len(board), len(board[0])
        def dfs(r, c):
            if 0 <= r < m and 0 <= c < n and board[r][c] == 'O':
                board[r][c] = '#'
                dfs(r + 1, c)
                dfs(r - 1, c)
                dfs(r, c + 1)
                dfs(r, c - 1)
        for r in range(m):
            for c in range(n):
                if r in (0, m - 1) or c in (0, n - 1):
                    dfs(r, c)
        for r in range(m):
            for c in range(n):
                board[r][c] = 'O' if board[r][c] == '#' else 'X'
`

const parse = (v) => (Array.isArray(v) ? v.map((r) => [...r]) : String(v ?? '').toUpperCase().split(/[;；|/]/).map((r) => r.match(/[XO]/g) || []).filter((r) => r.length))

export function trace({ board = [] } = {}) {
  const g = parse(board)
  const m = g.length
  const n = g[0]?.length ?? 0
  if (!n || m > 5 || n > 6 || g.some((r) => r.length !== n)) return only([], T('请输入由 X 和 O 组成的整齐棋盘，最多 5 行 6 列，用分号换行。', 'Enter a rectangle of X and O, at most 5 by 6, rows separated by semicolons.'))
  const { steps, snap } = makeRecorder([])
  const S = (cur, o) => snap({
    cells: [],
    table: { cols: g[0].map((_, j) => j), rows: g.map((r, i) => ({ label: String(i), cells: [...r], marks: Object.fromEntries(r.map((x, j) => [j, cur && cur.some(([a, b]) => a === i && b === j) ? 'probe' : x === '#' ? 'add' : x === 'O' ? 'warn' : null]).filter((e) => e[1])) })) },
    ...o,
  })
  S(null, { line: 3, speaker: 'K', say: T('连到边界的 O 围不住。所以反过来做：先从边上的 O 出发，把连着的都改成 #（插旗）。', 'An O connected to the border cannot be surrounded. So work backwards: from every border O, flag all connected ones with #.') })
  let flags = 0
  const fill = (r, c, got) => {
    if (r < 0 || r >= m || c < 0 || c >= n || g[r][c] !== 'O') return
    g[r][c] = '#'
    got.push([r, c])
    fill(r + 1, c, got)
    fill(r - 1, c, got)
    fill(r, c + 1, got)
    fill(r, c - 1, got)
  }
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if ((r === 0 || r === m - 1 || c === 0 || c === n - 1) && g[r][c] === 'O') {
        const got = []
        fill(r, c, got)
        flags += got.length
        S(got, { line: [13, 14, 5, 6], speaker: 'K', mood: 'happy', say: T(`边上的 (${r},${c}) 是 O，从它出发插旗，这一片共 ${got.length} 格。`, `Border cell (${r},${c}) is an O: flag its whole region, ${got.length} cell${got.length === 1 ? '' : 's'}.`) })
      }
    }
  }
  const trapped = g.flat().filter((x) => x === 'O').length
  S(null, { line: [11, 12, 13], speaker: 'K', say: T(`边界查完了：插旗 ${flags} 格。还剩 ${trapped} 个 O 没有旗子，它们被围住了。`, `The border is done: ${flags} flagged. ${trapped} O cell${trapped === 1 ? '' : 's'} without a flag are surrounded.`) })
  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) g[r][c] = g[r][c] === '#' ? 'O' : 'X'
  const out = JSON.stringify(g)
  S(null, { line: [15, 16, 17], speaker: 'K', mood: 'happy', say: T(`最后一遍：# 改回 O，其余一律写成 X。答案 = ${out}。`, `Last pass: # goes back to O, everything else becomes X. Answer = ${out}.`) })
  return steps
}
