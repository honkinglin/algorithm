// Leetcode 8 · 字符串转换整数 (atoi)
// 故事：一台「读数机」从左往右读字符串：先跳过空格，再看有没有正负号，然后一个数字一个数字地攒，碰到非数字就停。
import { makeRecorder } from './_kit.js'

export const code = `class Solution:
    def myAtoi(self, s: str) -> int:
        MAX_INT = 2 ** 31 - 1
        MIN_INT = -2 ** 31
        i, n = 0, len(s)
        while i < n and s[i] == ' ':
            i += 1
        if i == n:
            return 0
        sign = 1
        if s[i] == '-' or s[i] == '+':
            sign = -1 if s[i] == '-' else 1
            i += 1
        num = 0
        while i < n and '0' <= s[i] <= '9':
            digit = int(s[i])
            if sign == 1 and num > (MAX_INT - digit) // 10:
                return MAX_INT
            if sign == -1 and num > (MAX_INT + 1 - digit) // 10:
                return MIN_INT
            num = num * 10 + digit
            i += 1
        return sign * num
`

const MAX = 2 ** 31 - 1
const show = (c) => (c === ' ' ? '␣' : c)

export function trace({ s = '' } = {}) {
  const chars = [...String(s)]
  if (chars.length > 14) return [{ cells: [], marks: {}, window: null, best: null, pointers: [], vars: [], line: [], say: '⚠️ 最多 14 个字符。' }]
  const n = chars.length
  const cells = chars.map(show)
  const { steps, snap } = makeRecorder(cells)
  let i = 0
  let sign = 1
  let num = 0
  const read = []
  const ptr = () => (i < n ? { left: i } : {})
  const vars = () => [{ name: 'i', value: i }, { name: 'sign', value: sign }, { name: 'num', value: num }]
  const marks = (extra = {}) => ({ ...Object.fromEntries(read.map((k) => [k, 'add'])), ...extra })
  snap({ ...ptr(), vars: vars(), line: [3, 4, 5], speaker: 'K', say: `读数机准备好了：从第 0 格开始，符号默认是正（sign = 1），数字从 0 开始攒。结果必须落在 32 位整数范围 [-2147483648, 2147483647] 里。` })
  if (!n) {
    snap({ vars: vars(), line: [8, 9], speaker: 'K', mood: 'surprised', say: '字符串是空的，什么也没读到。答案 = 0。' })
    return steps
  }
  const sp = []
  while (i < n && chars[i] === ' ') { sp.push(i); i++ }
  if (sp.length) {
    snap({ ...ptr(), marks: Object.fromEntries(sp.map((k) => [k, 'drop'])), vars: vars(), line: [6, 7], speaker: 'K', say: `先跳过前导空格：一共 ${sp.length} 个，读数机走到第 ${i} 格。` })
  }
  if (i === n) {
    snap({ marks: Object.fromEntries(sp.map((k) => [k, 'drop'])), vars: vars(), line: [8, 9], speaker: 'K', mood: 'surprised', say: '全是空格，没有任何数字可读。答案 = 0。' })
    return steps
  }
  const spm = Object.fromEntries(sp.map((k) => [k, 'drop']))
  if (chars[i] === '-' || chars[i] === '+') {
    sign = chars[i] === '-' ? -1 : 1
    snap({ ...ptr(), marks: { ...spm, [i]: 'warn' }, vars: vars(), line: [10, 11, 12, 13], speaker: 'K', say: `碰到符号「${chars[i]}」，所以 sign = ${sign}，读数机再往前一格。` })
    spm[i] = 'drop'
    i++
  } else {
    snap({ ...ptr(), marks: spm, vars: vars(), line: [10, 11], speaker: 'K', say: `第 ${i} 格「${chars[i]}」不是符号，默认是正数，sign = 1。` })
  }
  while (i < n && chars[i] >= '0' && chars[i] <= '9') {
    const d = Number(chars[i])
    const over = sign === 1 ? num > Math.floor((MAX - d) / 10) : num > Math.floor((MAX + 1 - d) / 10)
    if (over) {
      const lim = sign === 1 ? MAX : -MAX - 1
      snap({ ...ptr(), marks: { ...spm, ...marks({ [i]: 'conflict' }) }, vars: vars(), line: sign === 1 ? [15, 16, 17, 18] : [15, 16, 19, 20], speaker: 'K', mood: 'surprised', say: `读到数字 ${d}：现在 num = ${num}，再接上 ${d} 就会超出 32 位范围，不用真的乘出来，直接截断返回 ${lim}。答案 = ${lim}。` })
      return steps
    }
    num = num * 10 + d
    read.push(i)
    snap({ ...ptr(), marks: { ...spm, ...marks({ [i]: 'probe' }) }, vars: vars(), line: [15, 16, 21, 22], speaker: 'K', mood: 'happy', say: `读到数字 ${d}：num = 上一个 × 10 + ${d} = ${num}。${num === 0 ? '（前导零，不影响结果）' : ''}` })
    i++
  }
  const ans = (sign * num) || 0
  if (i < n) {
    snap({ ...ptr(), marks: { ...spm, ...marks({ [i]: 'conflict' }) }, vars: vars(), line: [15, 23], speaker: 'K', mood: 'surprised', say: `第 ${i} 格「${chars[i]}」不是数字，读数机停下。${read.length ? `读到的数是 ${num}，乘上符号 ${sign}` : '一个数字都没读到'}，答案 = ${ans}。` })
  } else {
    snap({ marks: { ...spm, ...marks() }, vars: vars(), line: [15, 23], speaker: 'K', mood: 'happy', say: `字符串读完了。${read.length ? `读到的数是 ${num}，乘上符号 ${sign}` : '一个数字都没读到'}，答案 = ${ans}。` })
  }
  return steps
}
