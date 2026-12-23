// Leetcode 51 · N 皇后
// 故事：一行放一位皇后，放不下就回到上一行，把那位请走换个位置。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def solveNQueens(self, n: int) -> List[List[str]]:
        res, queens = [], []
        def place(r):
            if r == n:
                res.append(['.' * c + 'Q' + '.' * (n - c - 1) for c in queens])
                return
            for c in range(n):
                if all(c != q and abs(c - q) != r - i for i, q in enumerate(queens)):
                    queens.append(c)
                    place(r + 1)
                    queens.pop()
        place(0)
        return res
`

export function trace({ n = 0 } = {}) {
  if (n < 1 || n > 4) return only([], T('为了动画不太长，请输入 1 到 4。', 'To keep the animation short, enter 1 to 4.'))
  const { steps, snap } = makeRecorder([])
  const res = []
  const queens = []
  const idx = Array.from({ length: n }, (_, i) => i)
  const S = (o, kind = 'add') => snap({ cells: [], table: { cols: idx, rows: idx.map((r) => ({ label: String(r), cells: idx.map((c) => (queens[r] === c ? '♛' : '·')), marks: queens[r] === undefined ? {} : { [queens[r]]: kind } })) }, vars: [{ name: T('找到的解', 'solutions'), value: res.length }], ...o })
  S({ line: [3, 13], speaker: 'K', say: T('每行恰好一位皇后，所以一行一行地放。', 'Each row holds exactly one queen, so fill the board row by row.') })
  const place = (r) => {
    if (r === n) {
      res.push(queens.map((c) => '.'.repeat(c) + 'Q' + '.'.repeat(n - c - 1)))
      S({ line: [5, 6, 7], speaker: 'K', mood: 'happy', say: T(`${n} 位皇后都放好了，记下第 ${res.length} 个解。`, `All ${n} queens are placed: record solution ${res.length}.`) }, 'warn')
      return
    }
    let any = false
    for (let c = 0; c < n; c++) {
      if (!queens.every((q, i) => c !== q && Math.abs(c - q) !== r - i)) continue
      any = true
      queens.push(c)
      S({ line: [9, 10, 11], speaker: 'K', say: T(`第 ${r} 行放在第 ${c} 列，没有被攻击。`, `Row ${r}: column ${c} is safe, place a queen.`) })
      place(r + 1)
      queens.pop()
      S({ line: 12, speaker: 'K', say: T(`把第 ${r} 行第 ${c} 列的皇后拿走，试下一列。`, `Remove the queen at row ${r}, column ${c}, and try the next column.`) })
    }
    if (!any) S({ line: [8, 9], speaker: 'K', mood: 'surprised', say: T(`第 ${r} 行每一列都会被攻击，退回上一行。`, `Every column in row ${r} is attacked, so back up one row.`) })
  }
  place(0)
  S({ line: 14, speaker: 'K', mood: 'happy', say: T(`全部试完，共 ${res.length} 个解。答案 = ${JSON.stringify(res)}。`, `Everything has been tried: ${res.length} solutions. Answer = ${JSON.stringify(res)}.`) })
  return steps
}
