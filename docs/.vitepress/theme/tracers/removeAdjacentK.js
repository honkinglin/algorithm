// Leetcode 1209 · 删除字符串中的所有相邻重复项 II
// 故事：消消乐：栈里记「字母 + 连着几个」，凑满 k 个就整组消掉。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def removeDuplicates(self, s: str, k: int) -> str:
        stack = []
        for c in s:
            if stack and stack[-1][0] == c:
                stack[-1][1] += 1
            else:
                stack.append([c, 1])
            if stack[-1][1] == k:
                stack.pop()
        return ''.join(c * n for c, n in stack)
`

export function trace({ s = '', k = 2 } = {}) {
  if (!s || s.length > 16 || k < 2 || k > 5) return only([], T('s 是 1 到 16 个字母，k 在 2 到 5 之间。', 's has 1 to 16 letters and k is between 2 and 5.'))
  const cells = s.split('')
  const { steps, snap } = makeRecorder(cells)
  const st = []
  const S = (i, o) => snap({ right: i, stack: { items: st.map(([c, n]) => `${c}×${n}`) }, vars: [{ name: 'k', value: k }], ...o })
  S(null, { line: 3, speaker: 'K', say: T(`相邻的相同字母凑满 ${k} 个就消掉。栈里每一项记「字母和个数」。`, `${k} equal adjacent letters vanish. Each stack entry stores a letter and its count.`) })
  cells.forEach((c, i) => {
    if (st.length && st[st.length - 1][0] === c) st[st.length - 1][1]++
    else st.push([c, 1])
    const n = st[st.length - 1][1]
    S(i, { line: n > 1 ? [5, 6] : [7, 8], speaker: 'K', say: n > 1 ? T(`${c} 和栈顶一样，个数加到 ${n}。`, `${c} matches the top; its count becomes ${n}.`) : T(`${c} 是新的一组。`, `${c} starts a new group.`) })
    if (n === k) {
      st.pop()
      S(i, { line: [9, 10], speaker: 'K', mood: 'happy', say: T(`${c} 凑满 ${k} 个，整组消掉！`, `${c} reached ${k}: the whole group disappears!`) })
    }
  })
  const out = st.map(([c, n]) => c.repeat(n)).join('')
  S(null, { line: 11, speaker: 'K', mood: 'happy', say: T(`把栈里剩下的拼起来。答案 = "${out}"。`, `Join whatever is left. Answer = "${out}".`) })
  return steps
}
