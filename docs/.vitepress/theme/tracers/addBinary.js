// Leetcode 67 · 二进制求和
// 故事：只有 0 和 1 的竖式，满二进一。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def addBinary(self, a: str, b: str) -> str:
        i, j = len(a) - 1, len(b) - 1
        carry = 0
        res = []
        while i >= 0 or j >= 0 or carry:
            x = int(a[i]) if i >= 0 else 0
            y = int(b[j]) if j >= 0 else 0
            carry, d = divmod(x + y + carry, 2)
            res.append(str(d))
            i -= 1
            j -= 1
        return ''.join(reversed(res))
`

export function trace({ a = '', b = '' } = {}) {
  a = String(a)
  b = String(b)
  const ok = (s) => /^(0|1[01]{0,9})$/.test(s)
  if (!ok(a) || !ok(b)) return only([], T('请输入两个不带前导零的二进制串，最多 10 位。', 'Enter two binary strings without leading zeros, at most 10 bits.'))
  const w = Math.max(a.length, b.length) + 1
  const pad = (s) => [...Array(w - s.length).fill(' '), ...s]
  const top = pad(a)
  const bot = pad(b)
  const out = Array(w).fill(' ')
  const { steps, snap } = makeRecorder([])
  let carry = 0
  const table = (col) => {
    const m = (k) => (col === null ? {} : { [col]: k })
    return { cols: Array.from({ length: w }, (_, i) => w - 1 - i), rows: [{ label: 'a', cells: [...top], marks: m('probe') }, { label: 'b', cells: [...bot], marks: m('probe') }, { label: T('和', 'sum'), cells: [...out], marks: m('add') }] }
  }
  const S = (col, o) => snap({ cells: [], table: table(col), vars: [{ name: 'carry', value: carry }], ...o })
  S(null, { line: [3, 4, 5], speaker: 'K', say: T('右对齐，从最低位开始，每列最多是 1+1+进位 1 = 3。', 'Right-align and start at the lowest bit; a column sums to at most 1+1+1 = 3.') })
  let i = a.length - 1
  let j = b.length - 1
  let col = w - 1
  while (i >= 0 || j >= 0 || carry) {
    const x = i >= 0 ? Number(a[i]) : 0
    const y = j >= 0 ? Number(b[j]) : 0
    const c = carry
    const s = x + y + c
    carry = s >> 1
    out[col] = String(s & 1)
    S(col, { line: [7, 8, 9, 10], speaker: 'K', say: T(`${x} + ${y} + 进位 ${c} = ${s}，写 ${s & 1}，进 ${carry}。`, `${x} + ${y} + carry ${c} = ${s}: write ${s & 1}, carry ${carry}.`) })
    i--
    j--
    col--
  }
  S(null, { line: 13, speaker: 'K', mood: 'happy', say: T(`从高位往低位读出结果。答案 = ${out.join('').trim()}。`, `Read the bits from high to low. Answer = ${out.join('').trim()}.`) })
  return steps
}
