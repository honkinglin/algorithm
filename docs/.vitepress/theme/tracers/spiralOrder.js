// Leetcode 54 · 螺旋矩阵
// 故事：贴着墙走，走过的地方就把墙往里收一层。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def spiralOrder(self, matrix: List[List[int]]) -> List[int]:
        res = []
        while matrix:
            res += matrix.pop(0)
            for row in matrix:
                if row:
                    res.append(row.pop())
            if matrix:
                res += matrix.pop()[::-1]
            for row in matrix[::-1]:
                if row:
                    res.append(row.pop(0))
        return res
`

const parse = (v) => (Array.isArray(v) ? v.map((r) => [...r]) : String(v).split(/[;；|\/]/).map((r) => (r.match(/-?\d+/g) || []).map(Number)).filter((r) => r.length))

export function trace({ matrix = [] } = {}) {
  const g = parse(matrix)
  const m = g.length
  const n = m ? g[0].length : 0
  if (!m || m > 4 || n > 5 || g.some((r) => r.length !== n)) return only([], T('请输入最多 4 行 5 列的矩阵，如 1,2,3;4,5,6;7,8,9。', 'Enter a matrix of at most 4 rows and 5 columns, e.g. 1,2,3;4,5,6;7,8,9.'))
  const { steps, snap } = makeRecorder([])
  const done = new Set()
  const out = []
  const table = (cur) => ({ cols: Array.from({ length: n }, (_, j) => j), rows: g.map((r, i) => ({ label: T(`行 ${i}`, `Row ${i}`), cells: [...r], marks: Object.fromEntries(r.map((_, j) => [j, cur && cur[0] === i && cur[1] === j ? 'probe' : done.has(`${i},${j}`) ? 'drop' : null]).filter((e) => e[1])) })) })
  const S = (cur, o) => snap({ cells: [...out], table: table(cur), vars: [], ...o })
  S(null, { line: [3, 4], speaker: 'K', say: T('按「上边向右、右边向下、下边向左、左边向上」一圈圈往里剥。剥掉的格子划掉，读到的数排在上面。', 'Peel the matrix ring by ring: top row rightward, right column down, bottom row leftward, left column up. Peeled cells are struck out, and the values read are listed above.') })
  let top = 0, bottom = m - 1, left = 0, right = n - 1
  const take = (i, j, line, zh, en) => { done.add(`${i},${j}`); out.push(g[i][j]); S([i, j], { line, speaker: 'K', say: T(`${zh}，读到 ${g[i][j]}。`, `${en}: read ${g[i][j]}.`) }) }
  while (top <= bottom && left <= right) {
    for (let j = left; j <= right; j++) take(top, j, 5, '上边向右', 'Top row, rightward')
    top++
    for (let i = top; i <= bottom; i++) take(i, right, [6, 7, 8], '右边向下', 'Right column, downward')
    right--
    if (top <= bottom) { for (let j = right; j >= left; j--) take(bottom, j, [9, 10], '下边向左', 'Bottom row, leftward'); bottom-- }
    if (left <= right) { for (let i = bottom; i >= top; i--) take(i, left, [11, 12, 13], '左边向上', 'Left column, upward'); left++ }
  }
  S(null, { line: 14, speaker: 'K', mood: 'happy', say: T(`全部剥完了。答案 = ${JSON.stringify(out)}。`, `Everything is peeled. Answer = ${JSON.stringify(out)}.`) })
  return steps
}
