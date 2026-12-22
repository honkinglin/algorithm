// (English narration)
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def isValid(self, s: str) -> bool:
        stack = []
        mapping = {')': '(', ']': '[', '}': '{'}

        for c in s:
            if c in mapping.values():
                stack.append(c)
            else:
                if not stack or stack[-1] != mapping[c]:
                    return False
                stack.pop()

        return not stack
`

const PAIR = { ')': '(', ']': '[', '}': '{' }

export function trace({ s = '' } = {}) {
  const cells = [...s]
  if (!cells.length) return only(cells, 'Please enter at least one bracket, e.g. ([]).')
  if (cells.length > 12) return only(cells, 'At most 12 brackets.')
  if (cells.some((c) => !'()[]{}'.includes(c))) return only(cells, 'Only the six brackets ( ) [ ] { } are allowed.')
  const { steps, snap } = makeRecorder(cells)
  const stack = [] // 栈里存的是下标
  const done = new Set() // 已经配对完的下标
  const base = (extra = {}) => {
    const m = {}
    done.forEach((i) => { m[i] = 'drop' })
    stack.forEach((i) => { m[i] = 'add' })
    return { ...m, ...extra }
  }
  const view = (marksStack = {}) => ({ items: stack.map((i) => cells[i]), marks: marksStack })
  const S = (i, o) => snap({ left: null, right: null, pointers: i === null ? [] : [{ name: 'K', index: i }], vars: [{ name: 'stack', value: `[${stack.map((j) => cells[j]).join(' ')}]` }], ...o })

  S(null, { marks: {}, stack: view(), line: [3, 4], speaker: 'K', say: 'Start with an empty stack (a pile of plates). Put left brackets on it; when a right bracket arrives, check whether the top one matches.' })
  for (let i = 0; i < cells.length; i++) {
    const c = cells[i]
    if (!PAIR[c]) {
      stack.push(i)
      S(i, { marks: base({ [i]: 'probe' }), stack: view({ [stack.length - 1]: 'add' }), line: [6, 7, 8], speaker: 'K', say: `${c} is a left bracket: put it on top and wait for its right bracket.` })
      continue
    }
    if (!stack.length) {
      S(i, { marks: base({ [i]: 'conflict' }), stack: view(), line: [6, 9, 10, 11], speaker: 'K', mood: 'surprised', say: `${c} is a right bracket, but the stack is empty: no left bracket is waiting for it. Invalid. Answer = false.` })
      return steps
    }
    const top = stack[stack.length - 1]
    if (cells[top] !== PAIR[c]) {
      S(i, { marks: base({ [i]: 'conflict', [top]: 'conflict' }), stack: view({ [stack.length - 1]: 'conflict' }), line: [6, 9, 10, 11], speaker: 'K', mood: 'surprised', say: `${c} is a right bracket that needs ${PAIR[c]}, but the top is ${cells[top]}: no match. Invalid. Answer = false.` })
      return steps
    }
    S(i, { marks: base({ [i]: 'probe', [top]: 'probe' }), stack: view({ [stack.length - 1]: 'drop' }), line: [6, 9, 10, 12], speaker: 'K', mood: 'happy', say: `${c} is a right bracket needing ${PAIR[c]}, and the top is exactly ${cells[top]}: matched, so take the top away.` })
    stack.pop()
    done.add(top)
    done.add(i)
  }
  const ok = stack.length === 0
  S(null, {
    marks: base(), stack: view(ok ? {} : Object.fromEntries(stack.map((_, k) => [k, 'conflict']))), line: 14, speaker: 'K', mood: ok ? 'happy' : 'surprised',
    say: ok ? 'All brackets are scanned and the stack is empty: every left bracket found its right one. Answer = true.' : `All brackets are scanned, but ${stack.length} left bracket(s) are still waiting in the stack. Answer = false.`,
  })
  return steps
}
