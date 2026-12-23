// Leetcode 240 · 搜索二维矩阵 II
// 故事：从右上角出发：太大就往左，太小就往下。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def searchMatrix(self, matrix: List[List[int]], target: int) -> bool:
        r, c = 0, len(matrix[0]) - 1
        while r < len(matrix) and c >= 0:
            if matrix[r][c] == target:
                return True
            if matrix[r][c] > target:
                c -= 1
            else:
                r += 1
        return False
`

const parse = (v) => (Array.isArray(v) ? v : String(v ?? '').split(';').map((r) => (r.match(/-?\d+/g) || []).map(Number)))

export function trace({ matrix = [], target = 0 } = {}) {
  const g = parse(matrix)
  const m = g.length
  const n = g[0]?.length ?? 0
  if (!n || m > 5 || n > 6 || g.some((r) => r.length !== n) || g.some((r, i) => r.some((v, j) => (j && v < r[j - 1]) || (i && v < g[i - 1][j])))) return only([], T('请输入行、列都递增的矩阵，最多 5 行 6 列，用分号换行。', 'Enter a matrix increasing along rows and columns, at most 5 by 6, rows separated by semicolons.'))
  const { steps, snap } = makeRecorder([])
  let r = 0
  let c = n - 1
  const S = (o, kind = 'probe') => snap({ cells: [], table: { cols: g[0].map((_, j) => j), rows: g.map((row, i) => ({ label: String(i), cells: [...row], marks: Object.fromEntries(row.map((_, j) => [j, i === r && j === c ? kind : i < r || j > c ? 'drop' : null]).filter((e) => e[1])) })) }, vars: [{ name: 'r', value: r }, { name: 'c', value: c }], ...o })
  S({ line: 3, speaker: 'K', say: T('从右上角开始：它左边的都更小，下边的都更大。', 'Start at the top right: everything to its left is smaller, everything below is larger.') })
  while (r < m && c >= 0) {
    const x = g[r][c]
    if (x === target) {
      S({ line: [5, 6], speaker: 'K', mood: 'happy', say: T(`找到了 ${target}。答案 = true。`, `Found ${target}. Answer = true.`) }, 'add')
      return steps
    }
    if (x > target) {
      c--
      S({ line: [7, 8], speaker: 'K', say: T(`${x} 太大，这一列下面只会更大，整列去掉。`, `${x} is too big, and the column only grows downward: drop the column.`) })
    } else {
      r++
      S({ line: [9, 10], speaker: 'K', say: T(`${x} 太小，这一行左边只会更小，整行去掉。`, `${x} is too small, and the row only shrinks leftward: drop the row.`) })
    }
  }
  S({ line: 11, speaker: 'K', say: T(`走出了矩阵，没有 ${target}。答案 = false。`, `We walked off the matrix: ${target} is not there. Answer = false.`) })
  return steps
}
