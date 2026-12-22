// (English narration)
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
  if (!tk.length) return only([], 'Please enter an expression separated by spaces or commas, e.g. 2 1 + 3 *.')
  if (tk.length > 11) return only(tk, 'At most 11 symbols.')
  if (tk.some((t) => !/^-?\d+$/.test(t) && !(t in OPS))) return only(tk, 'Only integers and the four operators + - * / are allowed.')
  // 先试算一遍，保证表达式合法
  let depth = 0
  const probe = []
  for (const t of tk) {
    if (t in OPS) {
      if (depth < 2) return only(tk, `Operator ${t} has fewer than two numbers before it; this is not a valid reverse Polish expression.`)
      const b = probe.pop()
      const a = probe.pop()
      if (t === '/' && b === 0) return only(tk, 'The divisor cannot be 0.')
      probe.push(calc(t, a, b))
      depth--
    } else { probe.push(Number(t)); depth++ }
  }
  if (depth !== 1) return only(tk, 'Exactly one number must remain at the end; this is not a valid reverse Polish expression.')

  const { steps, snap } = makeRecorder(tk)
  const st = []
  const S = (i, o) => snap({ pointers: K(i), vars: [{ name: 'stack', value: show(st) }, ...(o.extra || [])], ...o })
  const base = (i, n) => { const m = {}; for (let j = 0; j < i; j++) m[j] = 'drop'; m[i] = 'probe'; return m }
  S(null, { marks: {}, stack: { items: [], marks: {} }, line: 3, speaker: 'K', say: 'Start with an empty stack. Push numbers; on an operator take the top two and compute.' })
  for (let i = 0; i < tk.length; i++) {
    const t = tk[i]
    if (!(t in OPS)) {
      st.push(Number(t))
      S(i, { marks: base(i), stack: { items: [...st], marks: { [st.length - 1]: 'add' } }, line: [4, 5, 6], speaker: 'K', say: `${t} is a number: push it.` })
      continue
    }
    const b = st[st.length - 1]
    const a = st[st.length - 2]
    S(i, { marks: base(i), stack: { items: [...st], marks: { [st.length - 1]: 'probe', [st.length - 2]: 'probe' } }, line: [4, 5, 7, 8, 9], speaker: 'K', mood: 'surprised', extra: [{ name: 'a', value: a }, { name: 'b', value: b }], say: `${t} is an operator: pop the top as b = ${b} (right operand), then the next as a = ${a} (left operand). Do not swap them.` })
    st.pop()
    st.pop()
    const r = calc(t, a, b)
    st.push(r)
    S(i, { marks: base(i), stack: { items: [...st], marks: { [st.length - 1]: 'add' } }, line: OPS[t], speaker: 'K', mood: 'happy', extra: [{ name: 'a', value: a }, { name: 'b', value: b }], say: `Compute a ${t} b = ${a} ${t} ${b} = ${r}${t === '/' ? ' (division truncates toward zero)' : ''} and push the result.` })
  }
  S(null, { marks: {}, stack: { items: [...st], marks: { 0: 'add' } }, line: 18, speaker: 'K', mood: 'happy', say: `Scan done; only one number is left in the stack, the value of the expression. Answer = ${st[0]}.` })
  return steps
}
