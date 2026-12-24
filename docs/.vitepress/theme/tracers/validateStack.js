// Leetcode 946 · 验证栈序列
// 故事：照着剧本演一遍：按 pushed 的顺序进栈，能出就按 popped 的顺序出。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def validateStackSequences(self, pushed: List[int], popped: List[int]) -> bool:
        stack = []
        j = 0
        for x in pushed:
            stack.append(x)
            while stack and stack[-1] == popped[j]:
                stack.pop()
                j += 1
        return not stack
`

export function trace({ pushed = [], popped = [] } = {}) {
  const n = pushed.length
  if (!n || n > 8 || popped.length !== n || new Set(pushed).size !== n || popped.some((x) => !pushed.includes(x)) || new Set(popped).size !== n) return only(pushed, T('pushed 是 1 到 8 个不同的数，popped 是它们的某种排列。', 'pushed holds 1 to 8 distinct numbers and popped is a permutation of them.'))
  const { steps, snap } = makeRecorder(pushed)
  const st = []
  let j = 0
  const S = (i, o) => snap({ right: i, stack: { items: [...st] }, vars: [{ name: T('下一个要出', 'next out'), value: j < n ? popped[j] : '-' }], ...o })
  S(null, { line: [3, 4], speaker: 'K', say: T(`出栈顺序要求是 ${popped.join(', ')}。模拟一遍，看能不能做到。`, `The required pop order is ${popped.join(', ')}. Simulate it and see whether that works.`) })
  pushed.forEach((x, i) => {
    st.push(x)
    S(i, { line: [5, 6], speaker: 'K', say: T(`${x} 进栈。`, `Push ${x}.`) })
    while (st.length && st[st.length - 1] === popped[j]) {
      const y = st.pop()
      j++
      S(i, { line: [7, 8, 9], speaker: 'K', mood: 'happy', say: T(`栈顶 ${y} 正是下一个要出的，弹出。`, `The top ${y} is the next one due out: pop it.`) })
    }
  })
  const ok = !st.length
  S(null, { line: 10, speaker: 'K', mood: ok ? 'happy' : 'surprised', say: ok ? T('栈清空了，这个出栈顺序做得到。答案 = true。', 'The stack is empty, so this pop order is possible. Answer = true.') : T(`数都进完了，栈里还压着 ${st.join(', ')}，顶上的不是该出的。答案 = false。`, `Everything is pushed but ${st.join(', ')} remain, and the top is not due. Answer = false.`) })
  return steps
}
