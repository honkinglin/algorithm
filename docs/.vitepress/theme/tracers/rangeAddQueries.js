// Leetcode 2536 · 子矩阵元素加 1
// 故事：给一整块地刷漆，只需要在每一行的开头记 +1、结尾后记 -1。
import { makeRecorder, only } from './_kit.js'
import { gridTable } from './_cells.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def rangeAddQueries(self, n: int, queries: List[List[int]]) -> List[List[int]]:
        diff = [[0] * (n + 1) for _ in range(n)]
        for r1, c1, r2, c2 in queries:
            for r in range(r1, r2 + 1):
                diff[r][c1] += 1
                diff[r][c2 + 1] -= 1
        return [list(accumulate(row[:n])) for row in diff]
`

export function trace({ n = 1, queries = [] } = {}) {
  const Q = Array.isArray(queries) ? queries : String(queries).split(/[;；]/).filter((s) => s.trim()).map((s) => (s.match(/\d+/g) || []).map(Number))
  if (!Number.isInteger(n) || n < 1 || n > 5 || !Q.length || Q.length > 5 || Q.some((q) => q.length !== 4 || !(q[0] >= 0 && q[1] >= 0 && q[2] >= q[0] && q[3] >= q[1] && q[2] < n && q[3] < n))) return only([], T('n 取 1 到 5；查询写成 r1,c1,r2,c2（分号分开，最多 5 个）。', 'n is 1 to 5; write queries as r1,c1,r2,c2 (semicolon separated, at most 5).'))
  const d = Array.from({ length: n }, () => Array(n + 1).fill(0))
  const { steps, snap } = makeRecorder([])
  const S = (g, mark, o) => snap({ cells: [], table: gridTable(g, mark), ...o })
  S(d, undefined, { line: [3], speaker: 'K', say: T('每一行做一个差分数组，右边多一列放结束标记。', 'Each row is its own difference array, with one extra column for end markers.') })
  for (const [r1, c1, r2, c2] of Q) {
    for (let r = r1; r <= r2; r++) { d[r][c1]++; d[r][c2 + 1]-- }
    S(d, (r, c) => (r >= r1 && r <= r2 ? (c === c1 ? 'add' : c === c2 + 1 ? 'conflict' : null) : null), { line: [4, 5, 6, 7], speaker: 'K', say: T(`(${r1},${c1}) 到 (${r2},${c2})：第 ${r1} 到 ${r2} 行各记一对 +1 / -1。`, `(${r1},${c1}) to (${r2},${c2}): rows ${r1} to ${r2} each get a +1 / -1 pair.`) })
  }
  const out = d.map((row) => { let c = 0; return row.slice(0, n).map((x) => (c += x)) })
  out.forEach((row, i) => {
    const g = d.map((r, k) => (k <= i ? [...out[k], r[n]] : r))
    S(g, (r) => (r === i ? 'add' : null), { line: 8, speaker: 'K', say: T(`第 ${i} 行从左到右累加得 [${row.join(',')}]。`, `Running total of row ${i} gives [${row.join(',')}].`) })
  })
  S(out, undefined, { line: 8, speaker: 'K', mood: 'happy', say: T(`所有行都还原了。答案 = ${JSON.stringify(out)}。`, `Every row is restored. Answer = ${JSON.stringify(out)}.`) })
  return steps
}
