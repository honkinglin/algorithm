// Leetcode 227 · 基本计算器 II
// 故事：账本。+ 和 - 把数字先记在账本上（减法记成负数），* 和 / 当场和上一笔合并。最后把账本上的数全部加起来。
import { makeRecorder, only } from './_kit.js'
import { K, show } from './_stack.js'

export const code = `class Solution:
    def calculate(self, s: str) -> int:
        num = 0
        stack = []
        prev_op = '+'
        for i in range(len(s)):
            c = s[i]
            if c.isdigit():
                num = num * 10 + int(c)
            if (not c.isdigit() and c != ' ') or i == len(s) - 1:
                if prev_op == '+':
                    stack.append(num)
                elif prev_op == '-':
                    stack.append(-num)
                elif prev_op == '*':
                    stack.append(stack.pop() * num)
                elif prev_op == '/':
                    stack.append(int(stack.pop() / num))
                prev_op = c
                num = 0
        return sum(stack)
`

const BR = { '+': [11, 12], '-': [11, 13, 14], '*': [11, 13, 15, 16], '/': [11, 13, 15, 17, 18] }

export function trace({ s = '' } = {}) {
  if (!s.trim()) return only([], '请输入一个算式，例如 3+2*2。')
  if (s.length > 13) return only([], '最多 13 个字符。')
  if (!/^\s*\d+(\s*[+\-*/]\s*\d+)*\s*$/.test(s)) return only([...s].map((c) => (c === ' ' ? '␣' : c)), '只能输入非负整数、+ - * / 和空格，而且要是一个完整的算式。')
  const cells = [...s].map((c) => (c === ' ' ? '␣' : c))
  const { steps, snap } = makeRecorder(cells)
  const st = []
  let num = 0
  let prev = '+'
  const S = (i, o) => snap({ pointers: K(i), vars: [{ name: 'num', value: num }, { name: 'prev_op', value: prev }, { name: 'stack', value: show(st) }], ...o })
  const mk = (i) => { const m = {}; for (let j = 0; j < i; j++) m[j] = 'drop'; m[i] = 'probe'; return m }
  S(null, { marks: {}, stack: { items: [], marks: {} }, line: [3, 4, 5], speaker: 'K', say: 'num 是正在读的数字，prev_op 记着「这个数字前面的运算符」（开头默认是 +），栈是账本。' })
  for (let i = 0; i < s.length; i++) {
    const c = s[i]
    const digit = /\d/.test(c)
    const last = i === s.length - 1
    const lines = [6, 7]
    if (digit) {
      num = num * 10 + Number(c)
      lines.push(8, 9)
    }
    if (!((!digit && c !== ' ') || last)) {
      S(i, { marks: mk(i), stack: { items: [...st], marks: {} }, line: lines, speaker: 'K', say: `读到数字 ${c}：num = num × 10 + ${c} = ${num}（数字可能不止一位）。` })
      continue
    }
    lines.push(10)
    const before = num
    let say
    let top = null
    if (prev === '+') { st.push(num); say = `轮到结算：上一个运算符是 +，${before} 记成 +${before}，放进账本。`; top = st.length - 1 }
    else if (prev === '-') { st.push(-num); say = `上一个运算符是 -，${before} 记成负数 ${-before}，放进账本。减法就是加负数。`; top = st.length - 1 }
    else if (prev === '*') { const a = st.pop(); st.push(a * num); say = `上一个运算符是 *，乘法优先：取出账本最上面的 ${a}，乘 ${before} 得 ${a * num}，放回去。`; top = st.length - 1 }
    else { const a = st.pop(); st.push(Math.trunc(a / num)); say = `上一个运算符是 /，除法优先：取出账本最上面的 ${a}，除以 ${before}，向零取整得 ${Math.trunc(a / num)}，放回去。`; top = st.length - 1 }
    lines.push(...BR[prev], 19, 20)
    S(i, { marks: mk(i), stack: { items: [...st], marks: { [top]: 'add' } }, line: lines, speaker: 'K', mood: 'happy', say })
    prev = c
    num = 0
  }
  const total = st.reduce((x, y) => x + y, 0)
  S(null, { marks: {}, stack: { items: [...st], marks: {} }, line: 21, speaker: 'K', mood: 'happy', say: `全部读完。把账本上的数加起来：${st.join(' + ').replace(/\+ -/g, '- ')} = ${total}。答案 = ${total}。` })
  return steps
}
