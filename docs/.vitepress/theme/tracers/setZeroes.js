// Leetcode 73 · 矩阵置零
// 故事：用第一行、第一列当作「便签」，记下哪些行列要清零，最后统一处理。
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def setZeroes(self, matrix: List[List[int]]) -> None:
        m, n = len(matrix), len(matrix[0])
        rowZero = any(matrix[0][i] == 0 for i in range(n))
        colZero = any(matrix[j][0] == 0 for j in range(m))
        for i in range(1, m):
            for j in range(1, n):
                if matrix[i][j] == 0:
                    matrix[i][0] = 0
                    matrix[0][j] = 0
        for i in range(1, m):
            for j in range(1, n):
                if matrix[i][0] == 0 or matrix[0][j] == 0:
                    matrix[i][j] = 0
        if rowZero:
            for i in range(n):
                matrix[0][i] = 0
        if colZero:
            for j in range(m):
                matrix[j][0] = 0
`

function parse(matrix) {
  if (Array.isArray(matrix)) return matrix.map((r) => [...r])
  return String(matrix).split(/[;；|\/]/).map((r) => (r.match(/-?\d+/g) || []).map(Number)).filter((r) => r.length)
}

export function trace({ matrix = [] } = {}) {
  const g = parse(matrix)
  if (!g.length) return only([], '请输入矩阵，行之间用分号隔开，如 1,1,1;1,0,1;1,1,1。')
  const n = g[0].length
  if (g.some((r) => r.length !== n)) return only([], '每一行的个数要一样。')
  const m = g.length
  if (m > 5 || n > 6) return only([], '最多 5 行 6 列。')
  const { steps, snap } = makeRecorder([])
  const fmt = (a) => JSON.stringify(a)
  const T = (marks, notes) => ({ cols: Array.from({ length: n }, (_, j) => j), rows: g.map((r, i) => ({ label: `行 ${i}`, cells: [...r], marks: marks[i] || {}, notes: notes?.[i] })) })
  snap({ cells: [], table: T({}), vars: [], line: [3], speaker: 'K', say: '把所有 0 所在的整行整列清零，而且不能开新的大数组。窍门：用第一行和第一列当「便签」，记下哪些行、哪些列要清零。' })
  const rowZero = g[0].some((v) => v === 0)
  const colZero = g.some((r) => r[0] === 0)
  const m1 = {}
  g[0].forEach((v, j) => { (m1[0] ||= {})[j] = v === 0 ? 'conflict' : 'warn' })
  g.forEach((r, i) => { (m1[i] ||= {})[0] = r[0] === 0 ? 'conflict' : 'warn' })
  snap({ cells: [], table: T(m1), vars: [{ name: 'rowZero', value: rowZero }, { name: 'colZero', value: colZero }], line: [4, 5], speaker: 'K', say: `第一行、第一列会被拿来当便签，里面原来的 0 会和便签混在一起。所以先单独记下来：第一行本来${rowZero ? '有' : '没有'} 0，第一列本来${colZero ? '有' : '没有'} 0。` })
  let found = 0
  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++) {
      if (g[i][j] === 0) {
        found++
        g[i][0] = 0
        g[0][j] = 0
        snap({ cells: [], table: T({ [i]: { [j]: 'probe', 0: 'add' }, 0: { [j]: 'add' } }), vars: [{ name: 'i', value: i }, { name: 'j', value: j }], line: [6, 7, 8, 9, 10], speaker: 'K', mood: 'surprised', say: `在第 ${i} 行第 ${j} 列发现 0。在便签上记一笔：第 ${i} 行的开头 matrix[${i}][0] 置 0（这行要清零），第 ${j} 列的开头 matrix[0][${j}] 置 0（这列要清零）。` })
      }
    }
  }
  if (!found) snap({ cells: [], table: T({}), vars: [], line: [6, 7, 8], speaker: 'K', say: '扫描内部（第一行、第一列以外的格子），没有发现 0，便签上没有新记录。' })
  const m3 = {}
  const cleared = []
  for (let i = 1; i < m; i++) for (let j = 1; j < n; j++) if (g[i][0] === 0 || g[0][j] === 0) { if (g[i][j] !== 0) cleared.push([i, j]); (m3[i] ||= {})[j] = 'conflict'; g[i][j] = 0 }
  for (let i = 1; i < m; i++) if (g[i][0] === 0) (m3[i] ||= {})[0] = m3[i]?.[0] || 'warn'
  for (let j = 1; j < n; j++) if (g[0][j] === 0) (m3[0] ||= {})[j] = m3[0]?.[j] || 'warn'
  snap({ cells: [], table: T(m3), vars: [], line: [11, 12, 13, 14], speaker: 'K', mood: 'happy', say: cleared.length ? `再扫一遍内部：只要这一行的便签（开头）或这一列的便签（顶部）是 0，这个格子就清零。红色是被清零的格子。` : '再扫一遍内部：没有哪一行或哪一列被标记，内部什么也不用改。' })
  if (rowZero) for (let j = 0; j < n; j++) g[0][j] = 0
  if (colZero) for (let i = 0; i < m; i++) g[i][0] = 0
  const m4 = {}
  if (rowZero) for (let j = 0; j < n; j++) (m4[0] ||= {})[j] = 'conflict'
  if (colZero) for (let i = 0; i < m; i++) (m4[i] ||= {})[0] = 'conflict'
  snap({ cells: [], table: T(m4), vars: [], line: [15, 16, 17, 18, 19, 20], speaker: 'K', say: rowZero || colZero ? `最后处理第一行和第一列：${rowZero ? '第一行原来有 0，整行清零。' : ''}${colZero ? '第一列原来有 0，整列清零。' : ''}` : '第一行、第一列原来都没有 0，不用处理。' })
  const all = {}
  g.forEach((r, i) => { all[i] = Object.fromEntries(r.map((v, j) => [j, v === 0 ? 'drop' : 'add'])) })
  snap({ cells: [], table: T(all), vars: [], line: [], speaker: 'K', mood: 'happy', say: `完成。答案 = ${fmt(g).replace(/\s/g, '')}。` })
  return steps
}
