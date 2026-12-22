// Leetcode 73 · Set Matrix Zeroes (English narration)
// Story: use the first row and first column as sticky notes to record which rows/columns to zero, then zero everything at the end.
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
  if (!g.length) return only([], 'Please enter a matrix with rows separated by semicolons, e.g. 1,1,1;1,0,1;1,1,1.')
  const n = g[0].length
  if (g.some((r) => r.length !== n)) return only([], 'Every row must have the same number of values.')
  const m = g.length
  if (m > 5 || n > 6) return only([], 'At most 5 rows and 6 columns.')
  const { steps, snap } = makeRecorder([])
  const fmt = (a) => JSON.stringify(a)
  const T = (marks, notes) => ({ cols: Array.from({ length: n }, (_, j) => j), rows: g.map((r, i) => ({ label: `Row ${i}`, cells: [...r], marks: marks[i] || {}, notes: notes?.[i] })) })
  snap({ cells: [], table: T({}), vars: [], line: [3], speaker: 'K', say: 'Zero out the whole row and column of every 0, without allocating a new big array. The trick: use the first row and first column as sticky notes to record which rows and columns must be zeroed.' })
  const rowZero = g[0].some((v) => v === 0)
  const colZero = g.some((r) => r[0] === 0)
  const m1 = {}
  g[0].forEach((v, j) => { (m1[0] ||= {})[j] = v === 0 ? 'conflict' : 'warn' })
  g.forEach((r, i) => { (m1[i] ||= {})[0] = r[0] === 0 ? 'conflict' : 'warn' })
  snap({ cells: [], table: T(m1), vars: [{ name: 'rowZero', value: rowZero }, { name: 'colZero', value: colZero }], line: [4, 5], speaker: 'K', say: `The first row and first column will be used as sticky notes, so any 0 already in them would mix with the notes. Record them first: the first row ${rowZero ? 'has' : 'has no'} 0 originally, and the first column ${colZero ? 'has' : 'has no'} 0 originally.` })
  let found = 0
  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++) {
      if (g[i][j] === 0) {
        found++
        g[i][0] = 0
        g[0][j] = 0
        snap({ cells: [], table: T({ [i]: { [j]: 'probe', 0: 'add' }, 0: { [j]: 'add' } }), vars: [{ name: 'i', value: i }, { name: 'j', value: j }], line: [6, 7, 8, 9, 10], speaker: 'K', mood: 'surprised', say: `Found a 0 at row ${i}, column ${j}. Write it on the notes: set matrix[${i}][0] to 0 (this row must be zeroed) and matrix[0][${j}] to 0 (this column must be zeroed).` })
      }
    }
  }
  if (!found) snap({ cells: [], table: T({}), vars: [], line: [6, 7, 8], speaker: 'K', say: 'Scanned the inside (cells outside the first row and column) and found no 0, so there are no new notes.' })
  const m3 = {}
  const cleared = []
  for (let i = 1; i < m; i++) for (let j = 1; j < n; j++) if (g[i][0] === 0 || g[0][j] === 0) { if (g[i][j] !== 0) cleared.push([i, j]); (m3[i] ||= {})[j] = 'conflict'; g[i][j] = 0 }
  for (let i = 1; i < m; i++) if (g[i][0] === 0) (m3[i] ||= {})[0] = m3[i]?.[0] || 'warn'
  for (let j = 1; j < n; j++) if (g[0][j] === 0) (m3[0] ||= {})[j] = m3[0]?.[j] || 'warn'
  snap({ cells: [], table: T(m3), vars: [], line: [11, 12, 13, 14], speaker: 'K', mood: 'happy', say: cleared.length ? `Scan the inside again: if this row's note (at the left) or this column's note (at the top) is 0, zero this cell. Red cells are the ones zeroed.` : 'Scan the inside again: no row or column is marked, so nothing inside changes.' })
  if (rowZero) for (let j = 0; j < n; j++) g[0][j] = 0
  if (colZero) for (let i = 0; i < m; i++) g[i][0] = 0
  const m4 = {}
  if (rowZero) for (let j = 0; j < n; j++) (m4[0] ||= {})[j] = 'conflict'
  if (colZero) for (let i = 0; i < m; i++) (m4[i] ||= {})[0] = 'conflict'
  snap({ cells: [], table: T(m4), vars: [], line: [15, 16, 17, 18, 19, 20], speaker: 'K', say: rowZero || colZero ? `Finally handle the first row and column: ${rowZero ? 'the first row had a 0, so zero the whole row. ' : ''}${colZero ? 'the first column had a 0, so zero the whole column.' : ''}` : 'The first row and column had no 0, nothing to do.' })
  const all = {}
  g.forEach((r, i) => { all[i] = Object.fromEntries(r.map((v, j) => [j, v === 0 ? 'drop' : 'add'])) })
  snap({ cells: [], table: T(all), vars: [], line: [], speaker: 'K', mood: 'happy', say: `Done. Answer = ${fmt(g).replace(/\s/g, '')}.` })
  return steps
}
