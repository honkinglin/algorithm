// Leetcode 357 · 统计各位数字都不同的数字个数
// 故事：填密码格：第一格不能是 0，后面每一格能用的数字越来越少。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def countNumbersWithUniqueDigits(self, n: int) -> int:
        total, ways, choices = 1, 9, 9
        for length in range(1, n + 1):
            total += ways
            ways *= choices
            choices -= 1
        return total
`

export function trace({ n = 0 } = {}) {
  if (!Number.isInteger(n) || n < 0 || n > 8) return only([], T('n 取 0 到 8。', 'n is between 0 and 8.'))
  const { steps, snap } = makeRecorder([])
  const rows = []
  let total = 1
  let ways = 9
  let choices = 9
  const S = (hot, o) => snap({ cells: [], table: { cols: [T('位数', 'digits'), T('这么多位的个数', 'count'), T('累计', 'total')], rows: rows.map((r, i) => ({ label: '', cells: r.map(String), marks: i === hot ? { 2: 'probe' } : {} })) }, ...o })
  rows.push([0, 1, 1])
  S(0, { line: 3, speaker: 'K', say: T('只有 0 这一个数算「0 位」，先记 1 个。', 'The number 0 alone counts for length zero, so start with 1.') })
  for (let len = 1; len <= n; len++) {
    total += ways
    rows.push([len, ways, total])
    S(len, { line: [5, 6, 7], speaker: 'K', say: len === 1 ? T(`1 位数有 9 个（1 到 9）。累计 ${total}。`, `There are 9 one-digit numbers, 1 to 9. Total ${total}.`) : T(`${len} 位数：首位 9 种（不能是 0），后面依次 9、8、7…… 种，一共 ${ways} 个。累计 ${total}。`, `${len}-digit numbers: 9 choices for the first digit, then 9, 8, 7 and so on: ${ways} in all. Total ${total}.`) })
    ways *= choices
    choices--
  }
  S(rows.length - 1, { line: 8, speaker: 'K', mood: 'happy', say: T(`小于 10 的 ${n} 次方的数里，答案 = ${total}。`, `Among numbers below 10 to the power ${n}: Answer = ${total}.`) })
  return steps
}
