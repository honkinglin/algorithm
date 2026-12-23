// Leetcode 48 · 旋转图像
// 故事：顺时针转 90 度 = 先沿主对角线对折，再把每一行左右翻过来。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def rotate(self, matrix: List[List[int]]) -> None:
        n = len(matrix)
        for i in range(n):
            for j in range(i + 1, n):
                matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]
        for row in matrix:
            row.reverse()
`

const parse = (v) => (Array.isArray(v) ? v.map((r) => [...r]) : String(v).split(/[;；|\/]/).map((r) => (r.match(/-?\d+/g) || []).map(Number)).filter((r) => r.length))

export function trace({ matrix = [] } = {}) {
  const g = parse(matrix)
  const n = g.length
  if (!n || n > 5 || g.some((r) => r.length !== n)) return only([], T('请输入 1 到 5 阶的方阵，如 1,2,3;4,5,6;7,8,9。', 'Enter a square matrix of size 1 to 5, e.g. 1,2,3;4,5,6;7,8,9.'))
  const { steps, snap } = makeRecorder([])
  const view = (marks = {}) => ({ cols: Array.from({ length: n }, (_, j) => j), rows: g.map((r, i) => ({ label: T(`行 ${i}`, `Row ${i}`), cells: [...r], marks: marks[i] || {} })) })
  const S = (marks, o) => snap({ cells: [], table: view(marks), vars: [], ...o })
  S(Object.fromEntries(g.map((_, i) => [i, { [i]: 'warn' }])), { line: 3, speaker: 'K', say: T('要在原地顺时针转 90 度。分两步走：先沿黄色的主对角线对折，再把每一行左右翻转。', 'Rotate 90 degrees clockwise in place, in two moves: fold along the yellow main diagonal, then flip each row left to right.') })
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
    const a = g[i][j]
    const b = g[j][i]
    g[i][j] = b
    g[j][i] = a
    const marks = {}
    ;(marks[i] ||= {})[j] = 'probe'
    ;(marks[j] ||= {})[i] = 'probe'
    S(marks, { line: [4, 5, 6], speaker: 'K', say: T(`对折：交换 (${i},${j}) 的 ${a} 和 (${j},${i}) 的 ${b}。`, `Fold: swap ${a} at (${i},${j}) with ${b} at (${j},${i}).`) })
  }
  for (let i = 0; i < n; i++) {
    g[i].reverse()
    S({ [i]: Object.fromEntries(g[i].map((_, j) => [j, 'add'])) }, { line: [7, 8], speaker: 'K', say: T(`把第 ${i} 行左右翻转。`, `Flip row ${i} left to right.`) })
  }
  S({}, { line: 8, speaker: 'K', mood: 'happy', say: T(`转好了。答案 = ${JSON.stringify(g)}。`, `Rotation done. Answer = ${JSON.stringify(g)}.`) })
  return steps
}
