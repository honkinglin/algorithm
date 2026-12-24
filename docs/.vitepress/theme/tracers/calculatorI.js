// Leetcode 224 · 基本计算器
// 故事：读到左括号，就把「目前算到多少、这个括号前是加还是减」打个包放进抽屉，回头再合并。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def calculate(self, s: str) -> int:
        total, num, sign = 0, 0, 1
        stack = []
        for c in s:
            if c.isdigit():
                num = num * 10 + int(c)
            elif c in '+-':
                total += sign * num
                num = 0
                sign = 1 if c == '+' else -1
            elif c == '(':
                stack.append((total, sign))
                total, sign = 0, 1
            elif c == ')':
                total += sign * num
                num = 0
                prev, s0 = stack.pop()
                total = prev + s0 * total
        return total + sign * num
`

// 只接受合法的表达式：数字、+、-、括号、空格
function valid(s) {
  const t = s.replace(/ /g, '')
  let i = 0
  const expr = () => {
    if (t[i] === '-') i++
    if (!term()) return false
    while (t[i] === '+' || t[i] === '-') { i++; if (!term()) return false }
    return true
  }
  const term = () => {
    if (t[i] === '(') { i++; if (!expr() || t[i] !== ')') return false; i++; return true }
    const m = t.slice(i).match(/^\d+/)
    if (!m) return false
    i += m[0].length
    return true
  }
  return expr() && i === t.length
}

export function trace({ s = '' } = {}) {
  if (s.length > 24 || !valid(s)) return only([], T('请输入只含数字、+、-、括号和空格的合法表达式，最多 24 个字符。', 'Enter a valid expression of digits, +, -, brackets and spaces, at most 24 characters.'))
  const cells = s.split('')
  const { steps, snap } = makeRecorder(cells)
  let total = 0
  let num = 0
  let sign = 1
  const st = []
  const S = (i, o) => snap({ right: i, stack: { items: st.map(([t, g]) => `${t}${g > 0 ? '+' : '-'}`) }, vars: [{ name: 'total', value: total }, { name: 'num', value: num }, { name: 'sign', value: sign > 0 ? '+' : '-' }], ...o })
  S(null, { line: [3, 4], speaker: 'K', say: T('只有加减和括号。total 是当前这层括号里算到的结果，sign 是下一个数前面的符号。', 'Only +, - and brackets. total is the result inside the current bracket level and sign belongs to the next number.') })
  cells.forEach((c, i) => {
    if (/\d/.test(c)) {
      num = num * 10 + Number(c)
      S(i, { line: [6, 7], speaker: 'K', say: T(`读到数字 ${c}，当前这个数是 ${num}。`, `Digit ${c}: the current number is ${num}.`) })
    } else if (c === '+' || c === '-') {
      total += sign * num
      num = 0
      sign = c === '+' ? 1 : -1
      S(i, { line: [8, 9, 10, 11], speaker: 'K', say: T(`读到 ${c}：先把前一个数结算进 total（= ${total}），记住新符号。`, `Read ${c}: fold the previous number into total (= ${total}) and remember the new sign.`) })
    } else if (c === '(') {
      st.push([total, sign])
      total = 0
      sign = 1
      S(i, { line: [12, 13, 14], speaker: 'K', say: T('左括号：把外层的 total 和符号压进栈，里面从 0 重新算。', 'Opening bracket: push the outer total and sign, and start again from 0 inside.') })
    } else if (c === ')') {
      total += sign * num
      num = 0
      const inner = total
      const [prev, s0] = st.pop()
      total = prev + s0 * total
      S(i, { line: [15, 16, 17, 18, 19], speaker: 'K', mood: 'happy', say: T(`右括号：括号里是 ${inner}，按外层符号合并：${prev} ${s0 > 0 ? '+' : '-'} (${inner}) = ${total}。`, `Closing bracket: the inside is ${inner}. Merge it with the outside: ${prev} ${s0 > 0 ? '+' : '-'} (${inner}) = ${total}.`) })
    }
  })
  const out = total + sign * num
  S(null, { line: 20, speaker: 'K', mood: 'happy', say: T(`最后一个数也结算掉。答案 = ${out}。`, `Fold in the last number. Answer = ${out}.`) })
  return steps
}
