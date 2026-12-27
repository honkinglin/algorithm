// Leetcode 37 · 解数独
// 故事：往空座位上试号码，走进死胡同就擦掉、退回上一个座位换号。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def solveSudoku(self, board: List[List[str]]) -> None:
        empty = [(r, c) for r in range(9) for c in range(9) if board[r][c] == '.']
        def ok(r, c, x):
            br, bc = r - r % 3, c - c % 3
            return all(board[r][k] != x and board[k][c] != x
                       and board[br + k // 3][bc + k % 3] != x for k in range(9))
        def dfs(i):
            if i == len(empty):
                return True
            r, c = empty[i]
            for x in '123456789':
                if ok(r, c, x):
                    board[r][c] = x
                    if dfs(i + 1):
                        return True
                    board[r][c] = '.'
            return False
        dfs(0)
`

const parse = (v) => (Array.isArray(v) ? v.map((r) => [...r]) : String(v ?? '').split(/[;；]/).map((r) => [...r.trim()]))

export function trace({ board = [] } = {}) {
  const g = parse(board)
  const bad = () => only([], T('请输入 9 行、每行 9 个字符（1 到 9 或点号），分号分行，最多 8 个空格，且不能有重复。', 'Enter 9 rows of 9 characters (1 to 9 or a dot), semicolon separated, at most 8 blanks and no repeats.'))
  if (g.length !== 9 || g.some((r) => r.length !== 9 || r.some((x) => !/^[1-9.]$/.test(x)))) return bad()
  const ok = (r, c, x) => {
    const br = r - (r % 3)
    const bc = c - (c % 3)
    return Array.from({ length: 9 }, (_, k) => k).every((k) => g[r][k] !== x && g[k][c] !== x && g[br + Math.floor(k / 3)][bc + (k % 3)] !== x)
  }
  const empty = []
  for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) if (g[r][c] === '.') empty.push([r, c])
  const dup = g.some((row, r) => row.some((x, c) => { if (x === '.') return false; g[r][c] = '.'; const fine = ok(r, c, x); g[r][c] = x; return !fine }))
  if (dup || empty.length > 8) return bad()
  const { steps, snap } = makeRecorder([])
  const S = (cur, kind, o) => snap({
    cells: [],
    table: { cols: g[0].map((_, j) => j), rows: g.map((row, i) => ({ label: String(i), cells: row.map((x) => (x === '.' ? '·' : x)), marks: Object.fromEntries(row.map((_, j) => [j, cur && cur[0] === i && cur[1] === j ? kind : empty.some(([a, b]) => a === i && b === j) && g[i][j] !== '.' ? 'add' : null]).filter((e) => e[1])) })) },
    ...o,
  })
  S(null, '', { line: [3], speaker: 'K', say: T(`共有 ${empty.length} 个空格，按从左到右、从上到下的顺序一个个填。`, `There are ${empty.length} blanks; fill them left to right, top to bottom.`) })
  let count = 0
  const dfs = (i) => {
    if (i === empty.length) return true
    const [r, c] = empty[i]
    for (const x of '123456789') {
      if (!ok(r, c, x)) continue
      g[r][c] = x
      if (count++ < 30) S([r, c], 'probe', { line: [13, 14, 15], speaker: 'K', say: T(`(${r},${c}) 试 ${x}：行、列、宫里都没有它。`, `Try ${x} at (${r},${c}): absent from its row, column and box.`) })
      if (dfs(i + 1)) return true
      g[r][c] = '.'
      if (count++ < 30) S([r, c], 'conflict', { line: [17], speaker: 'K', mood: 'surprised', say: T(`后面填不下去，把 (${r},${c}) 的 ${x} 擦掉。`, `The later cells cannot be filled, so erase ${x} from (${r},${c}).`) })
    }
    return false
  }
  const solved = dfs(0)
  const text = JSON.stringify(g)
  S(null, '', { line: solved ? [10, 19] : [18, 19], speaker: 'K', mood: solved ? 'happy' : 'surprised', say: solved ? T(`所有空格都填好了。答案 = ${text}。`, `Every blank is filled. Answer = ${text}.`) : T('这个盘面无解。', 'This board has no solution.') })
  return steps
}
