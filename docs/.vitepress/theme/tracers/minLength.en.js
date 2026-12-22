// (English narration)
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
  if (!cells.length) return only(cells, 'Please enter at least one uppercase letter, e.g. ABFCACDB.')
  if (cells.length > 12) return only(cells, 'At most 12 letters.')
  if (!/^[A-Z]+$/.test(s)) return only(cells, 'Only uppercase letters are allowed.')
  const { steps, snap } = makeRecorder(cells)
  const st = []
  const done = new Set()
  const S = (i, o) => snap({ pointers: K(i), vars: [{ name: 'stack', value: show(st.map((j) => cells[j])) }], ...o })
  S(null, { ...sv(cells, st, done), line: 3, speaker: 'K', say: 'Start with an empty stack. If a new letter forms AB or CD with the top, remove both.' })
  for (let i = 0; i < cells.length; i++) {
    const c = cells[i]
    const top = st[st.length - 1]
    if (st.length && ((c === 'B' && cells[top] === 'A') || (c === 'D' && cells[top] === 'C'))) {
      S(i, { ...sv(cells, st, done, { [i]: 'probe', [top]: 'probe' }, { [st.length - 1]: 'drop' }), line: [4, 5, 6, 7, 8, 9], speaker: 'K', mood: 'happy', say: `${c} arrives and the top is ${cells[top]}, forming ${cells[top]}${c}: remove both.` })
      st.pop()
      done.add(top)
      done.add(i)
    } else {
      st.push(i)
      S(i, { ...sv(cells, st, done, { [i]: 'probe' }, { [st.length - 1]: 'add' }), line: [4, 5, 10], speaker: 'K', say: st.length === 1 ? `The stack is empty, so just put ${c} on it.` : `${c} arrives; with the top ${cells[st[st.length - 2]]} it forms neither AB nor CD, so push it.` })
    }
  }
  S(null, { ...sv(cells, st, done), line: 11, speaker: 'K', mood: 'happy', say: `Scan done. ${st.length} letter(s) remain and nothing more can be removed. Answer = ${st.length}.` })
  return steps
}
