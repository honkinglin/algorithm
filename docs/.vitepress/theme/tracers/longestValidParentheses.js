// Leetcode 32 · 最长有效括号
// 故事：栈底插一面「界桩」，每配成一对，就从界桩量到当前位置。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def longestValidParentheses(self, s: str) -> int:
        stack = [-1]
        best = 0
        for i, c in enumerate(s):
            if c == '(':
                stack.append(i)
            else:
                stack.pop()
                if not stack:
                    stack.append(i)
                else:
                    best = max(best, i - stack[-1])
        return best
`

export function trace({ s = '' } = {}) {
  if (!/^[()]{0,14}$/.test(s)) return only([], T('请输入最多 14 个括号。', 'Enter at most 14 parentheses.'))
  const { steps, snap } = makeRecorder([...s])
  const stack = [-1]
  let best = 0
  let span = null
  const S = (i, o) => snap({ pointers: i === null ? [] : [{ name: 'i', index: i }], stack: { items: [...stack], label: 'stack' }, vars: [{ name: 'best', value: best }], best: span, ...o })
  S(null, { line: [3, 4], speaker: 'K', say: T('栈里存下标。先放一个 -1 当界桩：有效段从界桩的下一格开始量。', 'The stack holds indices. Start with -1 as a fence: a valid stretch is measured from just after the fence.') })
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '(') {
      stack.push(i)
      S(i, { line: [6, 7], speaker: 'K', say: T(`下标 ${i} 是左括号，压栈等配对。`, `Index ${i} opens: push it and wait for a partner.`) })
      continue
    }
    stack.pop()
    if (!stack.length) {
      stack.push(i)
      S(i, { line: [9, 10, 11], speaker: 'K', mood: 'surprised', marks: { [i]: 'conflict' }, say: T(`下标 ${i} 的右括号没人配，它成为新的界桩。`, `The closer at ${i} has no partner and becomes the new fence.`) })
      continue
    }
    const top = stack[stack.length - 1]
    const len = i - top
    const record = len > best
    if (record) {
      best = len
      span = [top + 1, i]
    }
    S(i, { line: [9, 12, 13], speaker: 'K', window: [top + 1, i], mood: record ? 'happy' : 'calm', say: T(`配成一对。现在栈顶是 ${top}，有效长度 ${i} - ${top < 0 ? '(-1)' : top} = ${len}${record ? '，刷新纪录' : ''}。`, `A pair closes. The top is now ${top}, so the valid length is ${i} - ${top < 0 ? '(-1)' : top} = ${len}${record ? ', a new record' : ''}.`) })
  }
  S(null, { line: 14, speaker: 'K', mood: 'happy', say: T(`扫完了。答案 = ${best}。`, `Scan complete. Answer = ${best}.`) })
  return steps
}
