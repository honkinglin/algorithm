// Leetcode 8 · String to Integer (atoi) (English narration)
// Story: a "reading machine" reads the string left to right: skip spaces, check the sign, collect digits one by one, stop at a non-digit.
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
  if (chars.length > 14) return [{ cells: [], marks: {}, window: null, best: null, pointers: [], vars: [], line: [], say: '⚠️ At most 14 characters.' }]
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
  snap({ ...ptr(), vars: vars(), line: [3, 4, 5], speaker: 'K', say: `The reader is ready: start at cell 0, the sign is positive by default (sign = 1), and the number starts at 0. The result must land in the 32-bit integer range [-2147483648, 2147483647].` })
  if (!n) {
    snap({ vars: vars(), line: [8, 9], speaker: 'K', mood: 'surprised', say: 'The string is empty, nothing was read. Answer = 0.' })
    return steps
  }
  const sp = []
  while (i < n && chars[i] === ' ') { sp.push(i); i++ }
  if (sp.length) {
    snap({ ...ptr(), marks: Object.fromEntries(sp.map((k) => [k, 'drop'])), vars: vars(), line: [6, 7], speaker: 'K', say: `First skip the leading spaces: ${sp.length} in total, so the reader moves to cell ${i}.` })
  }
  if (i === n) {
    snap({ marks: Object.fromEntries(sp.map((k) => [k, 'drop'])), vars: vars(), line: [8, 9], speaker: 'K', mood: 'surprised', say: 'Only spaces, there is no digit to read. Answer = 0.' })
    return steps
  }
  const spm = Object.fromEntries(sp.map((k) => [k, 'drop']))
  if (chars[i] === '-' || chars[i] === '+') {
    sign = chars[i] === '-' ? -1 : 1
    snap({ ...ptr(), marks: { ...spm, [i]: 'warn' }, vars: vars(), line: [10, 11, 12, 13], speaker: 'K', say: `Found the sign "${chars[i]}", so sign = ${sign}, and the reader moves one cell forward.` })
    spm[i] = 'drop'
    i++
  } else {
    snap({ ...ptr(), marks: spm, vars: vars(), line: [10, 11], speaker: 'K', say: `Cell ${i}, "${chars[i]}", is not a sign, so the number is positive by default, sign = 1.` })
  }
  while (i < n && chars[i] >= '0' && chars[i] <= '9') {
    const d = Number(chars[i])
    const over = sign === 1 ? num > Math.floor((MAX - d) / 10) : num > Math.floor((MAX + 1 - d) / 10)
    if (over) {
      const lim = sign === 1 ? MAX : -MAX - 1
      snap({ ...ptr(), marks: { ...spm, ...marks({ [i]: 'conflict' }) }, vars: vars(), line: sign === 1 ? [15, 16, 17, 18] : [15, 16, 19, 20], speaker: 'K', mood: 'surprised', say: `Read the digit ${d}: num = ${num} now, and appending ${d} would exceed the 32-bit range. No need to actually multiply; clamp and return ${lim}. Answer = ${lim}.` })
      return steps
    }
    num = num * 10 + d
    read.push(i)
    snap({ ...ptr(), marks: { ...spm, ...marks({ [i]: 'probe' }) }, vars: vars(), line: [15, 16, 21, 22], speaker: 'K', mood: 'happy', say: `Read the digit ${d}: num = previous × 10 + ${d} = ${num}.${num === 0 ? ' (a leading zero, it does not affect the result)' : ''}` })
    i++
  }
  const ans = (sign * num) || 0
  if (i < n) {
    snap({ ...ptr(), marks: { ...spm, ...marks({ [i]: 'conflict' }) }, vars: vars(), line: [15, 23], speaker: 'K', mood: 'surprised', say: `Cell ${i}, "${chars[i]}", is not a digit, so the reader stops. ${read.length ? `The number read is ${num}, times the sign ${sign}` : 'No digit was read'}, Answer = ${ans}.` })
  } else {
    snap({ marks: { ...spm, ...marks() }, vars: vars(), line: [15, 23], speaker: 'K', mood: 'happy', say: `The string is finished. ${read.length ? `The number read is ${num}, times the sign ${sign}` : 'No digit was read'}, Answer = ${ans}.` })
  }
  return steps
}
