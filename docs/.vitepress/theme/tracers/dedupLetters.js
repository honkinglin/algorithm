// Leetcode 316 · 去除重复字母
// 故事：排队时字母小的想往前站：前面那位大个子后面还会再来，就先请他出队。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def removeDuplicateLetters(self, s: str) -> str:
        last = {c: i for i, c in enumerate(s)}
        stack, seen = [], set()
        for i, c in enumerate(s):
            if c in seen:
                continue
            while stack and c < stack[-1] and last[stack[-1]] > i:
                seen.remove(stack.pop())
            stack.append(c)
            seen.add(c)
        return ''.join(stack)
`

export function trace({ s = '' } = {}) {
  s = String(s)
  if (!/^[a-z]{1,12}$/.test(s)) return only([], T('请输入 1 到 12 个小写字母。', 'Enter 1 to 12 lowercase letters.'))
  const cells = s.split('')
  const { steps, snap } = makeRecorder(cells)
  const last = {}
  cells.forEach((c, i) => { last[c] = i })
  const stack = []
  const S = (marks, o) => snap({ cells, marks, stack: { items: [...stack], label: 'stack' }, ...o })
  S({}, { line: [3, 4], speaker: 'K', say: T('先记下每个字母最后出现的位置：后面还有没有，决定能不能请它出队。', 'Record the last position of each letter: it decides whether a letter may be removed.') })
  for (let i = 0; i < cells.length; i++) {
    const c = cells[i]
    if (stack.includes(c)) {
      S({ [i]: 'drop' }, { line: [6, 7], speaker: 'K', say: T(`${c} 已经在队里，跳过。`, `${c} is already in the stack, so skip it.`) })
      continue
    }
    while (stack.length && c < stack[stack.length - 1] && last[stack[stack.length - 1]] > i) {
      const out = stack.pop()
      S({ [i]: 'probe', [last[out]]: 'ext' }, { line: [8, 9], speaker: 'K', mood: 'surprised', say: T(`${c} 比栈顶 ${out} 小，而 ${out} 在下标 ${last[out]} 还会出现，弹出它。`, `${c} is smaller than ${out}, and ${out} appears again at index ${last[out]}, so pop it.`) })
    }
    stack.push(c)
    S({ [i]: 'add' }, { line: [10, 11], speaker: 'K', say: T(`${c} 入栈。`, `Push ${c}.`) })
  }
  S({}, { line: 12, speaker: 'K', mood: 'happy', say: T(`栈里从底到顶就是结果。答案 = ${stack.join('')}。`, `Read the stack bottom to top. Answer = ${stack.join('')}.`) })
  return steps
}
