// Leetcode 150 · 逆波兰表达式求值
// 故事：数字先排队放进栈，遇到运算符就取出最上面两个数算一算，结果再放回去。
import { makeRecorder, only } from './_kit.js'
import { K, show } from './_stack.js'

export const code = `class Solution:
    def evalRPN(self, tokens: List[str]) -> int:
        stack = []
        for token in tokens:
            if token.lstrip('-').isdigit():
                stack.append(int(token))
            else:
                b = stack.pop()
                a = stack.pop()
                if token == '+':
                    stack.append(a + b)
                elif token == '-':
                    stack.append(a - b)
                elif token == '*':
                    stack.append(a * b)
                elif token == '/':
                    stack.append(int(a / b))
        return stack[0]
`

const OPS = { '+': [10, 11], '-': [10, 12, 13], '*': [10, 12, 14, 15], '/': [10, 12, 14, 16, 17] }
const calc = (op, a, b) => (op === '+' ? a + b : op === '-' ? a - b : op === '*' ? a * b : Math.trunc(a / b))

export function trace({ tokens = [] } = {}) {
  const tk = typeof tokens === 'string' ? tokens.split(/[\s,]+/).filter(Boolean) : tokens.map(String)
  if (!tk.length) return only([], '请输入表达式，用空格或逗号隔开，例如 2 1 + 3 *。')
  if (tk.length > 11) return only(tk, '最多 11 个符号。')
  if (tk.some((t) => !/^-?\d+$/.test(t) && !(t in OPS))) return only(tk, '只能输入整数和 + - * / 这四个运算符。')
  // 先试算一遍，保证表达式合法
  let depth = 0
  const probe = []
  for (const t of tk) {
    if (t in OPS) {
      if (depth < 2) return only(tk, `运算符 ${t} 前面不够两个数，这不是合法的逆波兰表达式。`)
      const b = probe.pop()
      const a = probe.pop()
      if (t === '/' && b === 0) return only(tk, '除数不能是 0。')
      probe.push(calc(t, a, b))
      depth--
    } else { probe.push(Number(t)); depth++ }
  }
  if (depth !== 1) return only(tk, '最后栈里要刚好剩一个数，这不是合法的逆波兰表达式。')

  const { steps, snap } = makeRecorder(tk)
  const st = []
  const S = (i, o) => snap({ pointers: K(i), vars: [{ name: 'stack', value: show(st) }, ...(o.extra || [])], ...o })
  const base = (i, n) => { const m = {}; for (let j = 0; j < i; j++) m[j] = 'drop'; m[i] = 'probe'; return m }
  S(null, { marks: {}, stack: { items: [], marks: {} }, line: 3, speaker: 'K', say: '准备一个空栈。数字先放进去，遇到运算符就取最上面的两个数来算。' })
  for (let i = 0; i < tk.length; i++) {
    const t = tk[i]
    if (!(t in OPS)) {
      st.push(Number(t))
      S(i, { marks: base(i), stack: { items: [...st], marks: { [st.length - 1]: 'add' } }, line: [4, 5, 6], speaker: 'K', say: `${t} 是数字，放到栈顶。` })
      continue
    }
    const b = st[st.length - 1]
    const a = st[st.length - 2]
    S(i, { marks: base(i), stack: { items: [...st], marks: { [st.length - 1]: 'probe', [st.length - 2]: 'probe' } }, line: [4, 5, 7, 8, 9], speaker: 'K', mood: 'surprised', extra: [{ name: 'a', value: a }, { name: 'b', value: b }], say: `${t} 是运算符：先弹出栈顶当 b = ${b}（右操作数），再弹出下面一个当 a = ${a}（左操作数）。顺序别弄反。` })
    st.pop()
    st.pop()
    const r = calc(t, a, b)
    st.push(r)
    S(i, { marks: base(i), stack: { items: [...st], marks: { [st.length - 1]: 'add' } }, line: OPS[t], speaker: 'K', mood: 'happy', extra: [{ name: 'a', value: a }, { name: 'b', value: b }], say: `算 a ${t} b = ${a} ${t} ${b} = ${r}${t === '/' ? '（除法向零取整）' : ''}，把结果放回栈顶。` })
  }
  S(null, { marks: {}, stack: { items: [...st], marks: { 0: 'add' } }, line: 18, speaker: 'K', mood: 'happy', say: `扫完了，栈里只剩一个数，就是整个表达式的值。答案 = ${st[0]}。` })
  return steps
}
