// Leetcode 118 · 杨辉三角
// 故事：叠罗汉：两端的人固定是 1，中间每个人接住头顶上两位的重量。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def generate(self, numRows: int) -> List[List[int]]:
        res = []
        for i in range(numRows):
            row = [1] * (i + 1)
            for j in range(1, i):
                row[j] = res[i - 1][j - 1] + res[i - 1][j]
            res.append(row)
        return res
`

export function trace({ numRows = 5 } = {}) {
  if (!Number.isInteger(numRows) || numRows < 1 || numRows > 7) return only([], T('行数请填 1 到 7。', 'Enter 1 to 7 rows.'))
  const { steps, snap } = makeRecorder([])
  const res = []
  const S = (row, j, o) => {
    const all = row ? [...res, row] : res
    const rows = (all.length ? all : [[]]).map((r, i) => ({
      label: String(i),
      cells: [...r],
      marks: j !== null && row && i === all.length - 1 ? { [j]: 'probe' } : j !== null && row && i === all.length - 2 ? { [j - 1]: 'warn', [j]: 'warn' } : {},
    }))
    snap({ cells: [], vars: [], table: { cols: false, rows }, ...o })
  }
  S(null, null, { line: 3, speaker: 'K', say: T(`要叠 ${numRows} 层。表格左对齐画，上一行的「左上」和「正上」就是罗汉头顶的两个人。`, `Build ${numRows} rows. Drawn flush left, the two parents of a number are the cells up-left and straight up.`) })
  for (let i = 0; i < numRows; i++) {
    const row = Array.from({ length: i + 1 }, (_, k) => (k === 0 || k === i ? 1 : '?'))
    S(row, null, { line: 5, speaker: 'K', say: T(`第 ${i} 行有 ${i + 1} 个数，两端是 1。`, `Row ${i} has ${i + 1} numbers, with 1 at both ends.`) })
    for (let j = 1; j < i; j++) {
      row[j] = res[i - 1][j - 1] + res[i - 1][j]
      S(row, j, { line: [6, 7], speaker: 'K', say: T(`${res[i - 1][j - 1]} + ${res[i - 1][j]} = ${row[j]}。`, `${res[i - 1][j - 1]} + ${res[i - 1][j]} = ${row[j]}.`) })
    }
    res.push(row)
  }
  S(null, null, { line: 9, speaker: 'K', mood: 'happy', say: T(`叠好了。答案 = ${JSON.stringify(res)}。`, `The triangle is complete. Answer = ${JSON.stringify(res)}.`) })
  return steps
}
