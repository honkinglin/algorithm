// Leetcode 1249 · 移除无效的括号
// 故事：配对舞会：右括号进场要牵走一个左括号，牵不到的请出去；最后还落单的左括号也请出去。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def minRemoveToMakeValid(self, s: str) -> str:
        chars = list(s)
        stack = []
        for i, c in enumerate(chars):
            if c == '(':
                stack.append(i)
            elif c == ')':
                if stack:
                    stack.pop()
                else:
                    chars[i] = ''
        for i in stack:
            chars[i] = ''
        return ''.join(chars)
`

export function trace({ s = '' } = {}) {
  if (!s || s.length > 14) return only([], T('s 要是 1 到 14 个字符。', 's must have 1 to 14 characters.'))
  const cells = s.split('')
  const { steps, snap } = makeRecorder(cells)
  const chars = [...cells]
  const st = []
  const marks = {}
  const S = (i, o) => snap({ right: i, marks: { ...marks }, stack: { items: st.map((x) => `(${x}`), label: T('等配对', 'unmatched') }, ...o })
  S(null, { line: [3, 4], speaker: 'K', say: T('栈里记着还没配对的左括号的下标。字母不用管。', 'The stack keeps the indices of unmatched opening brackets. Letters need no work.') })
  cells.forEach((c, i) => {
    if (c === '(') {
      st.push(i)
      marks[i] = 'warn'
      S(i, { line: [6, 7], speaker: 'K', say: T(`下标 ${i} 是左括号，先记下。`, `Index ${i} is an opening bracket: remember it.`) })
    } else if (c === ')') {
      if (st.length) {
        const j = st.pop()
        marks[i] = 'add'
        marks[j] = 'add'
        S(i, { line: [8, 9, 10], speaker: 'K', mood: 'happy', say: T(`右括号和下标 ${j} 的左括号配上了。`, `This closing bracket pairs with the one at index ${j}.`) })
      } else {
        chars[i] = ''
        marks[i] = 'drop'
        S(i, { line: [8, 11, 12], speaker: 'K', mood: 'surprised', say: T('这个右括号前面没有可配的左括号，删掉。', 'Nothing is waiting for this closing bracket, so remove it.') })
      }
    }
  })
  if (st.length) {
    st.forEach((i) => { chars[i] = ''; marks[i] = 'drop' })
    const n = st.length
    st.length = 0
    S(null, { line: [13, 14], speaker: 'K', say: T(`还有 ${n} 个左括号落单，全部删掉。`, `${n} opening bracket${n === 1 ? '' : 's'} never found a partner; remove them.`) })
  }
  const out = chars.join('')
  S(null, { line: 15, speaker: 'K', mood: 'happy', say: T(`剩下的字符拼起来就是合法的。答案 = "${out}"。`, `What is left is valid. Answer = "${out}".`) })
  return steps
}
