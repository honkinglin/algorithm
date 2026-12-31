// Leetcode 119 · 杨辉三角 II
// 故事：只用一排椅子，从右往左加，左边的旧数字还没被改掉。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def getRow(self, rowIndex: int) -> List[int]:
        row = [1] + [0] * rowIndex
        for i in range(1, rowIndex + 1):
            for j in range(i, 0, -1):
                row[j] += row[j - 1]
        return row
`

export function trace({ rowIndex = 4 } = {}) {
  const k = Number(rowIndex)
  if (!Number.isInteger(k) || k < 0 || k > 6) return only([], T('请输入 0 到 6 的整数。', 'Enter an integer from 0 to 6.'))
  const row = [1, ...Array(k).fill(0)]
  const { steps, snap } = makeRecorder(row.map(String))
  const S = (o) => snap({ cells: row.map(String), ...o })
  S({ line: 3, speaker: 'K', say: T('一排椅子，开头是 1，其余是 0。', 'One row of seats: a 1 followed by zeros.') })
  for (let i = 1; i <= k; i++) {
    for (let j = i; j > 0; j--) {
      const [a, b] = [row[j], row[j - 1]]
      row[j] += row[j - 1]
      S({ line: [5, 6], marks: { [j]: 'add', [j - 1]: 'probe' }, vars: [{ name: 'i', value: i }, { name: 'j', value: j }], speaker: 'K', say: T(`第 ${i} 行：位置 ${j} 是 ${a} + ${b} = ${row[j]}。`, `Row ${i}: seat ${j} becomes ${a} + ${b} = ${row[j]}.`) })
    }
  }
  S({ line: 7, speaker: 'K', mood: 'happy', say: T(`算完了。答案 = [${row.join(',')}]。`, `Done. Answer = [${row.join(',')}].`) })
  return steps
}
