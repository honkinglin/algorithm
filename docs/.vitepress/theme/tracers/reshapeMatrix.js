// Leetcode 566 · 重塑矩阵
// 故事：同学按原来的顺序排成一长队，再按新的每排人数坐下。
import { makeRecorder, only } from './_kit.js'
import { toGrid, rect, gridTable } from './_cells.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def matrixReshape(self, mat: List[List[int]], r: int, c: int) -> List[List[int]]:
        m, n = len(mat), len(mat[0])
        if m * n != r * c:
            return mat
        res = [[0] * c for _ in range(r)]
        for i in range(m * n):
            res[i // c][i % c] = mat[i // n][i % n]
        return res
`

export function trace({ mat = '', r = 1, c = 4 } = {}) {
  const g = toGrid(mat)
  r = Number(r)
  c = Number(c)
  if (!rect(g, 4, 4) || !(Number.isInteger(r) && Number.isInteger(c)) || r < 1 || c < 1 || r > 6 || c > 6) return only([], T('矩阵最大 4×4（如 1,2;3,4），r、c 在 1 到 6 之间。', 'A matrix up to 4×4 (such as 1,2;3,4); r and c from 1 to 6.'))
  const m = g.length
  const n = g[0].length
  const flat = g.flat()
  const cells = flat.map(String)
  const { steps, snap } = makeRecorder(cells)
  if (m * n !== r * c) {
    snap({ cells, line: [4, 5], speaker: 'K', say: T(`原来有 ${m * n} 个，新座位 ${r * c} 个，对不上，原样返回。答案 = ${JSON.stringify(g)}。`, `${m * n} values but ${r * c} seats: return the original. Answer = ${JSON.stringify(g)}.`) })
    return steps
  }
  const res = Array.from({ length: r }, () => Array(c).fill(null))
  const S = (i, o) => snap({ cells, marks: i === null ? {} : { [i]: 'probe' }, table: gridTable(res, (a, b) => (i !== null && a === Math.floor(i / c) && b === i % c ? 'add' : null), (v) => (v === null ? ' ' : String(v))), ...o })
  S(null, { line: 6, speaker: 'K', say: T(`按行排成一队，再坐进 ${r}×${c} 的新座位。`, `Line them up row by row, then seat them in a ${r}×${c} grid.`) })
  flat.forEach((v, i) => {
    res[Math.floor(i / c)][i % c] = v
    S(i, { line: [7, 8], vars: [{ name: 'i', value: i }], speaker: 'K', say: T(`第 ${i} 个是 ${v}，坐到第 ${Math.floor(i / c)} 排第 ${i % c} 列。`, `Item ${i} is ${v}: row ${Math.floor(i / c)}, column ${i % c}.`) })
  })
  S(null, { line: 9, speaker: 'K', mood: 'happy', say: T(`坐好了。答案 = ${JSON.stringify(res)}。`, `Everyone is seated. Answer = ${JSON.stringify(res)}.`) })
  return steps
}
