// Leetcode 2696 · 删除子串后的字符串最小长度
// 故事：消消乐（升级版）。栈顶 A 遇到 B、栈顶 C 遇到 D 就一起消掉。
import { makeRecorder, only } from './_kit.js'
import { sv, K, show } from './_stack.js'

export const code = `class Solution:
    def minLength(self, s: str) -> int:
        stack = []
        for c in s:
            if stack:
                top = stack[-1]
                if (c == 'B' and top == 'A') or (c == 'D' and top == 'C'):
                    stack.pop()
                    continue
            stack.append(c)
        return len(stack)
`

export function trace({ s = '' } = {}) {
  const cells = [...s]
  if (!cells.length) return only(cells, '请输入至少一个大写字母，例如 ABFCACDB。')
  if (cells.length > 12) return only(cells, '最多 12 个字母。')
  if (!/^[A-Z]+$/.test(s)) return only(cells, '只能输入大写字母。')
  const { steps, snap } = makeRecorder(cells)
  const st = []
  const done = new Set()
  const S = (i, o) => snap({ pointers: K(i), vars: [{ name: 'stack', value: show(st.map((j) => cells[j])) }], ...o })
  S(null, { ...sv(cells, st, done), line: 3, speaker: 'K', say: '准备一个空栈。新来的字母如果能和栈顶拼成 AB 或 CD，就一起消掉。' })
  for (let i = 0; i < cells.length; i++) {
    const c = cells[i]
    const top = st[st.length - 1]
    if (st.length && ((c === 'B' && cells[top] === 'A') || (c === 'D' && cells[top] === 'C'))) {
      S(i, { ...sv(cells, st, done, { [i]: 'probe', [top]: 'probe' }, { [st.length - 1]: 'drop' }), line: [4, 5, 6, 7, 8, 9], speaker: 'K', mood: 'happy', say: `来了 ${c}，栈顶是 ${cells[top]}，正好拼成 ${cells[top]}${c}：一起消掉。` })
      st.pop()
      done.add(top)
      done.add(i)
    } else {
      st.push(i)
      S(i, { ...sv(cells, st, done, { [i]: 'probe' }, { [st.length - 1]: 'add' }), line: [4, 5, 10], speaker: 'K', say: st.length === 1 ? `栈是空的，${c} 直接放上去。` : `来了 ${c}，和栈顶 ${cells[st[st.length - 2]]} 拼不成 AB 或 CD，放上去。` })
    }
  }
  S(null, { ...sv(cells, st, done), line: 11, speaker: 'K', mood: 'happy', say: `扫完了，栈里剩下 ${st.length} 个字母，没法再消了。答案 = ${st.length}。` })
  return steps
}
