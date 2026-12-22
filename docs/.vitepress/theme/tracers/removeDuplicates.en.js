// (English narration)
import { makeRecorder, only } from './_kit.js'
import { sv, K, show } from './_stack.js'
const text = (items) => (items.length ? items.join('') : 'empty string')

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
  if (!cells.length) return only(cells, 'Please enter at least one lowercase letter, e.g. abbaca.')
  if (cells.length > 12) return only(cells, 'At most 12 letters.')
  if (!/^[a-z]+$/.test(s)) return only(cells, 'Only lowercase letters are allowed.')
  const { steps, snap } = makeRecorder(cells)
  const st = []
  const done = new Set()
  const S = (i, o) => snap({ pointers: K(i), vars: [{ name: 'stack', value: show(st.map((j) => cells[j])) }], ...o })
  S(null, { ...sv(cells, st, done), line: 3, speaker: 'K', say: 'Start with an empty stack. For each letter, first check whether it equals the letter on top.' })
  for (let i = 0; i < cells.length; i++) {
    const c = cells[i]
    const top = st[st.length - 1]
    if (st.length && cells[top] === c) {
      S(i, { ...sv(cells, st, done, { [i]: 'probe', [top]: 'probe' }, { [st.length - 1]: 'drop' }), line: [4, 5, 6], speaker: 'K', mood: 'happy', say: `${c} arrives and the top is also ${c}: two adjacent equal letters, so remove both (take the top away and do not add the new one).` })
      st.pop()
      done.add(top)
      done.add(i)
    } else {
      st.push(i)
      S(i, { ...sv(cells, st, done, { [i]: 'probe' }, { [st.length - 1]: 'add' }), line: [4, 5, 7, 8], speaker: 'K', say: st.length === 1 ? `The stack is empty, so just put ${c} on it.` : `${c} arrives, the top is ${cells[st[st.length - 2]]}; they differ, so push it.` })
    }
  }
  const res = st.map((j) => cells[j])
  S(null, { ...sv(cells, st, done), line: 9, speaker: 'K', mood: 'happy', say: `Scan done. What is left in the stack, read bottom to top, is the result. Answer = ${text(res)}.` })
  return steps
}
