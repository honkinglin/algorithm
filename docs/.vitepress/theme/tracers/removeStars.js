// Leetcode 2390 · 从字符串中移除星号
// 故事：打字时按退格键。星号 = 退格，把刚打的那个字母删掉。
import { makeRecorder, only } from './_kit.js'
import { sv, K, show, text } from './_stack.js'

export const code = `class Solution:
    def removeStars(self, s: str) -> str:
        stack = []
        for c in s:
            if c == '*':
                if stack:
                    stack.pop()
            else:
                stack.append(c)
        return ''.join(stack)
`

export function trace({ s = '' } = {}) {
  const cells = [...s]
  if (!cells.length) return only(cells, '请输入至少一个字符，例如 leet**cod*e。')
  if (cells.length > 12) return only(cells, '最多 12 个字符。')
  if (!/^[a-z*]+$/.test(s)) return only(cells, '只能输入小写字母和 *。')
  const { steps, snap } = makeRecorder(cells)
  const st = []
  const done = new Set()
  const S = (i, o) => snap({ pointers: K(i), vars: [{ name: 'stack', value: show(st.map((j) => cells[j])) }], ...o })
  S(null, { ...sv(cells, st, done), line: 3, speaker: 'K', say: '准备一个空栈，当作「已经打出来的文字」。字母直接打上去，星号是退格键。' })
  for (let i = 0; i < cells.length; i++) {
    const c = cells[i]
    if (c !== '*') {
      st.push(i)
      S(i, { ...sv(cells, st, done, { [i]: 'probe' }, { [st.length - 1]: 'add' }), line: [4, 5, 8, 9], speaker: 'K', say: `${c} 是普通字母，打上去（压入栈顶）。` })
    } else if (st.length) {
      const top = st[st.length - 1]
      S(i, { ...sv(cells, st, done, { [i]: 'probe' }, { [st.length - 1]: 'drop' }), line: [4, 5, 6, 7], speaker: 'K', mood: 'surprised', say: `* 是退格：把刚打的 ${cells[top]} 删掉（弹出栈顶），星号自己也不留。` })
      st.pop()
      done.add(top)
      done.add(i)
    } else {
      done.add(i)
      S(i, { ...sv(cells, st, done), line: [4, 5, 6], speaker: 'K', say: '* 是退格，可是栈是空的，没有字母可删，什么也不做（题目保证不会出现这种情况）。' })
    }
  }
  const res = st.map((j) => cells[j])
  S(null, { ...sv(cells, st, done), line: 10, speaker: 'K', mood: 'happy', say: `全部处理完，栈里剩下的字母从底到顶拼起来就是结果。答案 = ${text(res)}。` })
  return steps
}
