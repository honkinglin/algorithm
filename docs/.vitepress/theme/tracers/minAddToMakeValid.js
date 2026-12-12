// Leetcode 921 · 使括号有效的最少添加
// 故事：栈里是「还在等右括号的左括号」。右括号来了栈是空的，说明它没人可配，要补一个左括号。
import { makeRecorder, only } from './_kit.js'
import { sv, K } from './_stack.js'

export const code = `class Solution:
    def minAddToMakeValid(self, s: str) -> int:
        stack = []
        count = 0
        for c in s:
            if c == '(':
                stack.append(c)
            else:
                if stack:
                    stack.pop()
                else:
                    count += 1
        return count + len(stack)
`

export function trace({ s = '' } = {}) {
  const cells = [...s]
  if (!cells.length) return only(cells, '请输入至少一个括号，例如 ())(。')
  if (cells.length > 12) return only(cells, '最多 12 个括号。')
  if (cells.some((c) => c !== '(' && c !== ')')) return only(cells, '只能输入 ( 和 )。')
  const { steps, snap } = makeRecorder(cells)
  const st = []
  const done = new Set()
  let count = 0
  const S = (i, o) => snap({ pointers: K(i), vars: [{ name: 'stack', value: `[${st.map((j) => cells[j]).join(' ')}]` }, { name: 'count', value: count }], ...o })
  S(null, { ...sv(cells, st, done), line: [3, 4], speaker: 'K', say: '栈里放还没配上右括号的左括号；count 数「没有左括号可配的右括号」。' })
  for (let i = 0; i < cells.length; i++) {
    const c = cells[i]
    if (c === '(') {
      st.push(i)
      S(i, { ...sv(cells, st, done, { [i]: 'probe' }, { [st.length - 1]: 'add' }), line: [5, 6, 7], speaker: 'K', say: '( 是左括号，放进栈，等着一个右括号来配。' })
    } else if (st.length) {
      const top = st[st.length - 1]
      S(i, { ...sv(cells, st, done, { [i]: 'probe' }, { [st.length - 1]: 'drop' }), line: [5, 6, 8, 9, 10], speaker: 'K', mood: 'happy', say: ') 来了，栈里有等着的 (：配对成功，弹出一个。' })
      st.pop()
      done.add(top)
      done.add(i)
    } else {
      count++
      done.add(i)
      S(i, { ...sv(cells, st, done, { [i]: 'conflict' }), line: [5, 6, 8, 9, 11, 12], speaker: 'K', mood: 'surprised', say: `) 来了，可是栈是空的，没有左括号可以配。只能在前面补一个 (：count = ${count}。` })
    }
  }
  const ans = count + st.length
  S(null, { ...sv(cells, st, done, {}, Object.fromEntries(st.map((_, k) => [k, 'conflict']))), line: 13, speaker: 'K', mood: 'happy', say: `扫完了：补左括号 ${count} 个（给多出来的 ）），补右括号 ${st.length} 个（给栈里剩下的 (），一共 ${count} + ${st.length}。答案 = ${ans}。` })
  return steps
}
