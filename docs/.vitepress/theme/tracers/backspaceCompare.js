// Leetcode 844 · 比较含退格的字符串
// 故事：两台文本编辑器，各敲一串字，# 是退格键。分别敲完，看屏幕上的字一不一样。
import { makeRecorder, only } from './_kit.js'
import { sv, K, show, text } from './_stack.js'

export const code = `class Solution:
    def backspaceCompare(self, s: str, t: str) -> bool:
        def build(string):
            stack = []
            for c in string:
                if c == '#':
                    if stack:
                        stack.pop()
                else:
                    stack.append(c)
            return stack

        return build(s) == build(t)
`

export function trace({ s = '', t = '' } = {}) {
  if (!s.length || !t.length) return only([...s], 's 和 t 都至少要有一个字符。')
  if (s.length > 10 || t.length > 10) return only([...s], 's 和 t 各最多 10 个字符。')
  if (!/^[a-z#]+$/.test(s + t)) return only([...s], '只能输入小写字母和 #。')
  const out = {}
  const first = { cells: [...s] }
  const { steps, snap } = makeRecorder(first.cells)

  const build = (str, name) => {
    const cells = [...str]
    const st = []
    const done = new Set()
    const S = (i, o) => snap({ cells, pointers: K(i), vars: [{ name: 'string', value: name }, { name: 'stack', value: show(st.map((j) => cells[j])) }], ...o })
    S(null, { ...sv(cells, st, done), line: [3, 4], speaker: 'K', say: `${name === 's' ? '先' : '再'}给 ${name} = ${str} 配一台编辑器（空栈）：字母打上去，# 是退格。` })
    for (let i = 0; i < cells.length; i++) {
      const c = cells[i]
      if (c !== '#') {
        st.push(i)
        S(i, { ...sv(cells, st, done, { [i]: 'probe' }, { [st.length - 1]: 'add' }), line: [5, 6, 9, 10], speaker: 'K', say: `${c} 是普通字母，打上去（压入栈顶）。` })
      } else if (st.length) {
        const top = st[st.length - 1]
        S(i, { ...sv(cells, st, done, { [i]: 'probe' }, { [st.length - 1]: 'drop' }), line: [5, 6, 7, 8], speaker: 'K', mood: 'surprised', say: `# 是退格：删掉刚打的 ${cells[top]}（弹出栈顶）。` })
        st.pop()
        done.add(top)
        done.add(i)
      } else {
        done.add(i)
        S(i, { ...sv(cells, st, done), line: [5, 6, 7], speaker: 'K', say: '# 是退格，可是编辑器是空的，什么也不会发生。' })
      }
    }
    const res = st.map((j) => cells[j])
    S(null, { ...sv(cells, st, done), line: 11, speaker: 'K', mood: 'happy', say: `${name} 敲完了，屏幕上的字是「${text(res)}」。` })
    return res
  }

  const a = build(s, 's')
  const b = build(t, 't')
  const ok = a.join('') === b.join('')
  const cells = [...t]
  snap({
    cells, pointers: [], marks: {}, stack: { items: b, marks: {} }, line: 13, speaker: 'K', mood: ok ? 'happy' : 'surprised',
    vars: [{ name: 'build(s)', value: show(a) }, { name: 'build(t)', value: show(b) }],
    say: `两台编辑器的结果：s → 「${text(a)}」，t → 「${text(b)}」，${ok ? '一模一样' : '不一样'}。答案 = ${ok}。`,
  })
  return steps
}
