// Leetcode 66 · 加一
// 故事：里程表进位，9 翻成 0，往左一格继续。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def plusOne(self, digits: List[int]) -> List[int]:
        for i in range(len(digits) - 1, -1, -1):
            if digits[i] < 9:
                digits[i] += 1
                return digits
            digits[i] = 0
        return [1] + digits
`

export function trace({ digits = [] } = {}) {
  const a = (Array.isArray(digits) ? digits : String(digits).split(',')).map(Number)
  if (!a.length || a.length > 10 || a.some((v) => !Number.isInteger(v) || v < 0 || v > 9) || (a.length > 1 && a[0] === 0)) return only([], T('请输入 1 到 10 个 0-9 的数字，首位不为 0。', 'Enter 1 to 10 digits from 0 to 9 without a leading zero.'))
  const { steps, snap } = makeRecorder([...a])
  const done = {}
  const S = (marks, o) => snap({ cells: [...a], marks: { ...done, ...marks }, ...o })
  S({}, { line: 3, speaker: 'K', say: T('从最右边的个位开始加 1。', 'Start adding one at the rightmost digit.') })
  for (let i = a.length - 1; i >= 0; i--) {
    if (a[i] < 9) {
      a[i]++
      S({ [i]: 'add' }, { line: [4, 5, 6], speaker: 'K', mood: 'happy', say: T(`这一位小于 9，加 1 变成 ${a[i]}，没有进位，结束。答案 = [${a.join(',')}]。`, `This digit is below 9: it becomes ${a[i]} with no carry, done. Answer = [${a.join(',')}].`) })
      return steps
    }
    a[i] = 0
    done[i] = 'drop'
    S({}, { line: 7, speaker: 'K', say: T('这一位是 9，翻成 0，进位传给左边。', 'This digit is 9: it rolls over to 0 and carries left.') })
  }
  const out = [1, ...a]
  snap({ cells: out, marks: { 0: 'add' }, line: 8, speaker: 'K', mood: 'happy', say: T(`所有位都进位了，最前面补一个 1。答案 = [${out.join(',')}]。`, `Every digit carried, so put a 1 in front. Answer = [${out.join(',')}].`) })
  return steps
}
