// Leetcode 6 · Z 字形变换
// 故事：发牌员在几排座位间上下来回走，每到一排放一张牌，最后一排一排收。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def convert(self, s: str, numRows: int) -> str:
        if numRows == 1:
            return s
        rows = [''] * numRows
        r, step = 0, -1
        for c in s:
            rows[r] += c
            if r == 0 or r == numRows - 1:
                step = -step
            r += step
        return ''.join(rows)
`

export function trace({ s = '', numRows = 1 } = {}) {
  s = String(s)
  const n = Number(numRows)
  if (!/^[A-Za-z,.]{1,12}$/.test(s) || n < 1 || n > 5) return only([], T('s 是 1 到 12 个字母（可含逗号、句点），numRows 是 1 到 5。', 's has 1 to 12 letters (commas and dots allowed) and numRows is 1 to 5.'))
  const { steps, snap } = makeRecorder([])
  if (n === 1) {
    snap({ cells: s.split(''), line: [3, 4], speaker: 'K', say: T(`只有一排，原样返回。答案 = ${s}。`, `With one row the string is unchanged. Answer = ${s}.`) })
    return steps
  }
  const at = []
  const S = (cur, o) => snap({ cells: [], table: { cols: s.split('').map((_, i) => i), rows: Array.from({ length: n }, (_, r) => ({ label: String(r), cells: s.split('').map((c, i) => (at[i] === r ? c : '·')), marks: Object.fromEntries(at.map((row, i) => [i, row === r ? (i === cur ? 'probe' : 'add') : null]).filter((e) => e[1])) })) }, ...o })
  S(-1, { line: [5, 6], speaker: 'K', say: T(`准备 ${n} 排，从第 0 排开始往下走。`, `Prepare ${n} rows and start walking down from row 0.`) })
  let r = 0
  let step = -1
  for (let i = 0; i < s.length; i++) {
    at[i] = r
    const turn = r === 0 || r === n - 1
    if (turn) step = -step
    S(i, { line: turn ? [8, 9, 10, 11] : [8, 11], speaker: 'K', say: turn ? T(`${s[i]} 放在第 ${r} 排；到头了，掉头往${step > 0 ? '下' : '上'}走。`, `Put ${s[i]} in row ${r}; this is an end, so turn ${step > 0 ? 'downward' : 'upward'}.`) : T(`${s[i]} 放在第 ${r} 排。`, `Put ${s[i]} in row ${r}.`) })
    r += step
  }
  const rows = Array.from({ length: n }, (_, k) => s.split('').filter((_, i) => at[i] === k).join(''))
  S(-1, { line: 12, speaker: 'K', mood: 'happy', say: T(`从第 0 排起依次收牌。答案 = ${rows.join('')}。`, `Collect the rows from the top. Answer = ${rows.join('')}.`) })
  return steps
}
