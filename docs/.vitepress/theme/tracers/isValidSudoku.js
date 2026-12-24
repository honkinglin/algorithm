// Leetcode 36 · 有效的数独
// 故事：巡考员查座位：每填一个数，就在「这一行、这一列、这一宫」三本登记簿上各记一笔。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def isValidSudoku(self, board: List[List[str]]) -> bool:
        seen = set()
        for r in range(9):
            for c in range(9):
                x = board[r][c]
                if x == '.':
                    continue
                keys = (('row', r, x), ('col', c, x), ('box', r // 3, c // 3, x))
                if any(k in seen for k in keys):
                    return False
                seen.update(keys)
        return True
`

const parse = (v) => (Array.isArray(v) ? v : String(v ?? '').split(/[;；]/).map((r) => [...r.trim()]))

export function trace({ board = [] } = {}) {
  const g = parse(board)
  if (g.length !== 9 || g.some((r) => r.length !== 9 || r.some((x) => !/^[1-9.]$/.test(x)))) return only([], T('请输入 9 行、每行 9 个字符（1 到 9 或点号），行之间用分号分开。', 'Enter 9 rows of 9 characters (1 to 9 or a dot), separated by semicolons.'))
  const filled = g.flat().filter((x) => x !== '.').length
  if (filled > 36) return only([], T('为了动画不太长，最多填 36 个数。', 'To keep the animation short, fill at most 36 cells.'))
  const { steps, snap } = makeRecorder([])
  const done = []
  const S = (cur, clash, o) => snap({
    cells: [],
    vars: [],
    table: {
      cols: g[0].map((_, j) => j),
      rows: g.map((row, i) => ({
        label: String(i),
        cells: row.map((x) => (x === '.' ? '·' : x)),
        marks: Object.fromEntries(row.map((_, j) => [j, clash.some(([a, b]) => a === i && b === j) ? 'conflict' : cur && cur[0] === i && cur[1] === j ? 'probe' : done.some(([a, b]) => a === i && b === j) ? 'add' : null]).filter((e) => e[1])),
      })),
    },
    ...o,
  })
  S(null, [], { line: 3, speaker: 'K', say: T('点号是空格，不用管。只检查已经填的数有没有重复，不要求能解出来。', 'Dots are empty. We only check the filled digits for repeats; the puzzle need not be solvable.') })
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const x = g[r][c]
      if (x === '.') continue
      const hits = done.filter(([a, b]) => g[a][b] === x && (a === r || b === c || (Math.floor(a / 3) === Math.floor(r / 3) && Math.floor(b / 3) === Math.floor(c / 3))))
      if (hits.length) {
        const [a, b] = hits[0]
        const where = a === r ? T('同一行', 'row') : b === c ? T('同一列', 'column') : T('同一个 3×3 宫', '3x3 box')
        S([r, c], [[r, c], [a, b]], { line: [10, 11], speaker: 'K', mood: 'surprised', say: T(`(${r},${c}) 的 ${x} 和 (${a},${b}) 在${where}，重复了。答案 = false。`, `The ${x} at (${r},${c}) repeats the one at (${a},${b}) in the same ${where}. Answer = false.`) })
        return steps
      }
      done.push([r, c])
      S([r, c], [], { line: [9, 10, 12], speaker: 'K', say: T(`(${r},${c}) 是 ${x}：第 ${r} 行、第 ${c} 列、第 (${Math.floor(r / 3)},${Math.floor(c / 3)}) 宫都没见过它，登记。`, `(${r},${c}) holds ${x}: not yet seen in row ${r}, column ${c} or box (${Math.floor(r / 3)},${Math.floor(c / 3)}), so record it.`) })
    }
  }
  S(null, [], { line: 13, speaker: 'K', mood: 'happy', say: T('所有填好的数都查完，没有重复。答案 = true。', 'Every filled digit is checked with no repeats. Answer = true.') })
  return steps
}
