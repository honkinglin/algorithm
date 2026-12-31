// Leetcode 171 · Excel 表列序号
// 故事：一种用 26 个字母数数的进位法。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def titleToNumber(self, columnTitle: str) -> int:
        num = 0
        for ch in columnTitle:
            num = num * 26 + ord(ch) - ord('A') + 1
        return num
`

export function trace({ columnTitle = '' } = {}) {
  const s = String(columnTitle)
  if (!/^[A-Z]{1,6}$/.test(s)) return only([], T('请输入 1 到 6 个大写字母。', 'Enter 1 to 6 uppercase letters.'))
  const cells = s.split('')
  const { steps, snap } = makeRecorder(cells)
  let num = 0
  const S = (o) => snap({ cells, vars: [{ name: 'num', value: num }], ...o })
  S({ line: 3, speaker: 'K', say: T('A 是 1，Z 是 26，像 26 进制。', 'A is 1 and Z is 26, much like base 26.') })
  cells.forEach((ch, i) => {
    const prev = num
    const v = ch.charCodeAt(0) - 64
    num = num * 26 + v
    S({ line: [4, 5], marks: { [i]: 'add' }, speaker: 'K', say: T(`${ch} 是 ${v}：${prev} × 26 + ${v} = ${num}。`, `${ch} is ${v}: ${prev} × 26 + ${v} = ${num}.`) })
  })
  S({ line: 6, speaker: 'K', mood: 'happy', say: T(`读完了。答案 = ${num}。`, `All read. Answer = ${num}.`) })
  return steps
}
