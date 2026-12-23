// Leetcode 91 · 解码方法
// 故事：破译电报：每次读一位或两位数字，数一数一共有几种读法。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def numDecodings(self, s: str) -> int:
        prev, cur = 0, 1
        for i in range(len(s)):
            ways = 0
            if s[i] != '0':
                ways += cur
            if i and 10 <= int(s[i - 1:i + 1]) <= 26:
                ways += prev
            prev, cur = cur, ways
        return cur
`

export function trace({ s = '' } = {}) {
  if (!/^\d{1,10}$/.test(s)) return only([], T('请输入 1 到 10 位数字。', 'Enter 1 to 10 digits.'))
  const { steps, snap } = makeRecorder([...s])
  let prev = 0
  let cur = 1
  const S = (i, o) => snap({ pointers: i === null ? [] : [{ name: 'i', index: i }], vars: [{ name: 'prev', value: prev }, { name: 'cur', value: cur }], ...o })
  S(null, { line: 3, speaker: 'K', say: T('A=1，B=2，……Z=26。cur 是读到当前位置的方法数，prev 是少读一位时的方法数。', 'A=1, B=2, ... Z=26. cur counts the ways up to here, prev the ways one digit earlier.') })
  for (let i = 0; i < s.length; i++) {
    let ways = 0
    const parts = []
    if (s[i] !== '0') {
      ways += cur
      parts.push(T(`"${s[i]}" 单独读有 ${cur} 种`, `reading "${s[i]}" alone gives ${cur}`))
    }
    const two = i ? Number(s.slice(i - 1, i + 1)) : 0
    if (two >= 10 && two <= 26) {
      ways += prev
      parts.push(T(`"${two}" 合起来读有 ${prev} 种`, `reading "${two}" as a pair gives ${prev}`))
    }
    prev = cur
    cur = ways
    S(i, { line: [5, 6, 7, 8, 9, 10], speaker: 'K', mood: ways ? 'calm' : 'surprised', marks: { [i]: ways ? 'probe' : 'conflict' }, say: parts.length ? T(`${parts.join('，')}，一共 ${ways} 种。`, `Here ${parts.join(' and ')}, ${ways} in total.`) : T(`这里单独读、合起来读都不行，方法数是 0。`, `Neither a single digit nor a pair works here: 0 ways.`) })
  }
  S(null, { line: 11, speaker: 'K', mood: 'happy', say: T(`读完了。答案 = ${cur}。`, `All digits read. Answer = ${cur}.`) })
  return steps
}
