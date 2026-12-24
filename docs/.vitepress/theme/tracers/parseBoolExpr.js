// Leetcode 1106 · 解析布尔表达式
// 故事：一层层拆快递：遇到右括号，就把这一层的 t / f 全倒出来，按前面的标签合成一个。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def parseBoolExpr(self, expression: str) -> bool:
        stack = []
        for c in expression:
            if c == ')':
                values = []
                while stack[-1] != '(':
                    values.append(stack.pop())
                stack.pop()
                op = stack.pop()
                if op == '!':
                    stack.append('f' if values[0] == 't' else 't')
                elif op == '&':
                    stack.append('f' if 'f' in values else 't')
                else:
                    stack.append('t' if 't' in values else 'f')
            elif c != ',':
                stack.append(c)
        return stack[0] == 't'
`

function valid(s) {
  let i = 0
  const expr = () => {
    if (s[i] === 't' || s[i] === 'f') { i++; return true }
    const op = s[i]
    if (!'!&|'.includes(op) || s[i + 1] !== '(') return false
    i += 2
    let n = 0
    do { if (n) i++; if (!expr()) return false; n++ } while (s[i] === ',')
    if (s[i] !== ')' || (op === '!' && n !== 1)) return false
    i++
    return true
  }
  return !!s && expr() && i === s.length
}

export function trace({ expression = '' } = {}) {
  if (expression.length > 24 || !valid(expression)) return only([], T('请输入合法的布尔表达式，例如 &(t,|(f,t))，最多 24 个字符。', 'Enter a valid boolean expression such as &(t,|(f,t)), at most 24 characters.'))
  const cells = expression.split('')
  const { steps, snap } = makeRecorder(cells)
  const st = []
  const S = (i, o) => snap({ right: i, stack: { items: [...st] }, ...o })
  S(null, { line: 3, speaker: 'K', say: T('除了逗号，字符都压进栈。一看到右括号，就结算最里面这一层。', 'Push every character except commas. A closing bracket settles the innermost level.') })
  cells.forEach((c, i) => {
    if (c === ',') return
    if (c !== ')') {
      st.push(c)
      S(i, { line: [17, 18], speaker: 'K', say: T(`${c} 进栈。`, `Push ${c}.`) })
      return
    }
    const values = []
    while (st[st.length - 1] !== '(') values.push(st.pop())
    st.pop()
    const op = st.pop()
    const res = op === '!' ? (values[0] === 't' ? 'f' : 't') : op === '&' ? (values.includes('f') ? 'f' : 't') : values.includes('t') ? 't' : 'f'
    st.push(res)
    const name = { '!': T('取反', 'NOT'), '&': T('与', 'AND'), '|': T('或', 'OR') }[op]
    S(i, { line: [5, 6, 7, 8, 9, 10], speaker: 'K', mood: 'happy', say: T(`右括号：弹出这一层的 ${values.reverse().join('、')}，做「${name}」运算，得到 ${res}，压回栈里。`, `Closing bracket: pop ${values.reverse().join(', ')}, apply ${name}, and push the result ${res}.`) })
  })
  const out = st[0] === 't'
  S(null, { line: 19, speaker: 'K', mood: 'happy', say: T(`栈里只剩一个结果。答案 = ${out}。`, `One result is left on the stack. Answer = ${out}.`) })
  return steps
}
