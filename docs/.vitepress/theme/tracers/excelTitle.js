// Leetcode 168 · Excel 表列名称
// 故事：没有 0 的 26 进制，每次先减 1 再取余。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def convertToTitle(self, columnNumber: int) -> str:
        res = []
        n = columnNumber
        while n > 0:
            n, d = divmod(n - 1, 26)
            res.append(chr(ord('A') + d))
        return ''.join(reversed(res))
`

export function trace({ columnNumber = 0 } = {}) {
  let n = Number(columnNumber)
  if (!Number.isInteger(n) || n < 1 || n > 999999) return only([], T('请输入 1 到 999999 的整数。', 'Enter an integer from 1 to 999999.'))
  const { steps, snap } = makeRecorder([])
  const res = []
  const S = (marks, o) => snap({ cells: [...res].reverse(), marks, vars: [{ name: 'n', value: n }], ...o })
  S({}, { line: [3, 4], speaker: 'K', say: T('A 到 Z 代表 1 到 26，没有代表 0 的字母。', 'A to Z stand for 1 to 26; no letter stands for 0.') })
  while (n > 0) {
    const before = n
    const d = (n - 1) % 26
    n = Math.floor((n - 1) / 26)
    const c = String.fromCharCode(65 + d)
    res.push(c)
    S({ 0: 'add' }, { line: [6, 7], speaker: 'K', say: T(`${before} 先减 1，除以 26 余 ${d}，对应 ${c}，写在最前面；剩下 ${n}。`, `Subtract 1 from ${before}; the remainder mod 26 is ${d}, which is ${c}. Put it in front; ${n} remains.`) })
  }
  S({}, { line: 8, speaker: 'K', mood: 'happy', say: T(`从高位读到低位。答案 = ${[...res].reverse().join('')}。`, `Read from the high end. Answer = ${[...res].reverse().join('')}.`) })
  return steps
}
