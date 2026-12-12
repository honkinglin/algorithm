// Leetcode 1047 · 删除字符串中的所有相邻重复项
// 故事：消消乐。新来的字母和最上面那个一样，两个一起消掉；不一样就叠上去。
import { makeRecorder, only } from './_kit.js'
import { sv, K, show, text } from './_stack.js'

export const code = `class Solution:
    def removeDuplicates(self, s: str) -> str:
        stack = []
        for c in s:
            if stack and stack[-1] == c:
                stack.pop()
            else:
                stack.append(c)
        return ''.join(stack)
`

export function trace({ s = '' } = {}) {
  const cells = [...s]
  if (!cells.length) return only(cells, '请输入至少一个小写字母，例如 abbaca。')
  if (cells.length > 12) return only(cells, '最多 12 个字母。')
  if (!/^[a-z]+$/.test(s)) return only(cells, '只能输入小写字母。')
  const { steps, snap } = makeRecorder(cells)
  const st = []
  const done = new Set()
  const S = (i, o) => snap({ pointers: K(i), vars: [{ name: 'stack', value: show(st.map((j) => cells[j])) }], ...o })
  S(null, { ...sv(cells, st, done), line: 3, speaker: 'K', say: '准备一个空栈。每来一个字母，先看它和栈顶是不是同一个字母。' })
  for (let i = 0; i < cells.length; i++) {
    const c = cells[i]
    const top = st[st.length - 1]
    if (st.length && cells[top] === c) {
      S(i, { ...sv(cells, st, done, { [i]: 'probe', [top]: 'probe' }, { [st.length - 1]: 'drop' }), line: [4, 5, 6], speaker: 'K', mood: 'happy', say: `来了 ${c}，栈顶也是 ${c}：两个相邻的一样，一起消掉（把栈顶拿走，新字母也不放）。` })
      st.pop()
      done.add(top)
      done.add(i)
    } else {
      st.push(i)
      S(i, { ...sv(cells, st, done, { [i]: 'probe' }, { [st.length - 1]: 'add' }), line: [4, 5, 7, 8], speaker: 'K', say: st.length === 1 ? `栈是空的，${c} 直接放上去。` : `来了 ${c}，栈顶是 ${cells[st[st.length - 2]]}，不一样，放上去。` })
    }
  }
  const res = st.map((j) => cells[j])
  S(null, { ...sv(cells, st, done), line: 9, speaker: 'K', mood: 'happy', say: `扫完了，栈里剩下的从底到顶拼起来就是结果。答案 = ${text(res)}。` })
  return steps
}
