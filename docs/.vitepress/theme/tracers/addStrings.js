// Leetcode 415 · 字符串相加
// 故事：列竖式，从个位开始一位一位加，满十进一。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def addStrings(self, num1: str, num2: str) -> str:
        i, j = len(num1) - 1, len(num2) - 1
        carry = 0
        res = []
        while i >= 0 or j >= 0 or carry:
            a = int(num1[i]) if i >= 0 else 0
            b = int(num2[j]) if j >= 0 else 0
            carry, d = divmod(a + b + carry, 10)
            res.append(str(d))
            i -= 1
            j -= 1
        return ''.join(reversed(res))
`

export function trace({ num1 = '', num2 = '' } = {}) {
  num1 = String(num1)
  num2 = String(num2)
  const ok = (s) => /^(0|[1-9]\d{0,8})$/.test(s)
  if (!ok(num1) || !ok(num2)) return only([], T('请输入两个不带前导零的非负整数，最多 9 位。', 'Enter two non-negative integers without leading zeros, at most 9 digits.'))
  const w = Math.max(num1.length, num2.length) + 1
  const pad = (s) => [...Array(w - s.length).fill(' '), ...s]
  const top = pad(num1)
  const bot = pad(num2)
  const out = Array(w).fill(' ')
  const { steps, snap } = makeRecorder([])
  const table = (col) => {
    const m = (k) => (col === null ? {} : { [col]: k })
    return { cols: Array.from({ length: w }, (_, i) => w - 1 - i), rows: [{ label: 'num1', cells: [...top], marks: m('probe') }, { label: 'num2', cells: [...bot], marks: m('probe') }, { label: T('和', 'sum'), cells: [...out], marks: m('add') }] }
  }
  let carry = 0
  const S = (col, o) => snap({ cells: [], table: table(col), vars: [{ name: 'carry', value: carry }], ...o })
  S(null, { line: [3, 4, 5], speaker: 'K', say: T('两数右对齐，列号是第几位，从第 0 位（个位）开始。', 'Right-align the numbers; the column header is the digit position, starting at 0 (ones).') })
  let i = num1.length - 1
  let j = num2.length - 1
  let col = w - 1
  while (i >= 0 || j >= 0 || carry) {
    const a = i >= 0 ? Number(num1[i]) : 0
    const b = j >= 0 ? Number(num2[j]) : 0
    const c = carry
    const s = a + b + c
    carry = Math.floor(s / 10)
    out[col] = String(s % 10)
    S(col, { line: [7, 8, 9, 10], speaker: 'K', say: T(`${a} + ${b} + 进位 ${c} = ${s}，写 ${s % 10}，进 ${carry}。`, `${a} + ${b} + carry ${c} = ${s}: write ${s % 10}, carry ${carry}.`) })
    i--
    j--
    col--
  }
  S(null, { line: 13, speaker: 'K', mood: 'happy', say: T(`个位最先写下，读的时候从高位读。答案 = ${out.join('').trim()}。`, `Digits were produced from the ones place; read from the high end. Answer = ${out.join('').trim()}.`) })
  return steps
}
