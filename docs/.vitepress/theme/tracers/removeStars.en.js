// (English narration)
import { makeRecorder, only } from './_kit.js'
import { sv, K, show } from './_stack.js'
const text = (items) => (items.length ? items.join('') : 'empty string')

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
  if (!cells.length) return only(cells, 'Please enter at least one character, e.g. leet**cod*e.')
  if (cells.length > 12) return only(cells, 'At most 12 characters.')
  if (!/^[a-z*]+$/.test(s)) return only(cells, 'Only lowercase letters and * are allowed.')
  const { steps, snap } = makeRecorder(cells)
  const st = []
  const done = new Set()
  const S = (i, o) => snap({ pointers: K(i), vars: [{ name: 'stack', value: show(st.map((j) => cells[j])) }], ...o })
  S(null, { ...sv(cells, st, done), line: 3, speaker: 'K', say: 'Start with an empty stack as the “text typed so far”. Letters are typed onto it; a star is the backspace key.' })
  for (let i = 0; i < cells.length; i++) {
    const c = cells[i]
    if (c !== '*') {
      st.push(i)
      S(i, { ...sv(cells, st, done, { [i]: 'probe' }, { [st.length - 1]: 'add' }), line: [4, 5, 8, 9], speaker: 'K', say: `${c} is a normal letter: type it (push it).` })
    } else if (st.length) {
      const top = st[st.length - 1]
      S(i, { ...sv(cells, st, done, { [i]: 'probe' }, { [st.length - 1]: 'drop' }), line: [4, 5, 6, 7], speaker: 'K', mood: 'surprised', say: `* is backspace: delete the ${cells[top]} just typed (pop the top); the star itself is not kept either.` })
      st.pop()
      done.add(top)
      done.add(i)
    } else {
      done.add(i)
      S(i, { ...sv(cells, st, done), line: [4, 5, 6], speaker: 'K', say: '* is backspace, but the stack is empty, so there is nothing to delete (the problem guarantees this never happens).' })
    }
  }
  const res = st.map((j) => cells[j])
  S(null, { ...sv(cells, st, done), line: 10, speaker: 'K', mood: 'happy', say: `All processed. The letters left in the stack, read bottom to top, are the result. Answer = ${text(res)}.` })
  return steps
}
