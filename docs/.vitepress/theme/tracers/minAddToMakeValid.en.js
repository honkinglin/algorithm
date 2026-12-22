// (English narration)
import { makeRecorder, only } from './_kit.js'
import { sv, K } from './_stack.js'

export const code = `class Solution:
    def minAddToMakeValid(self, s: str) -> int:
        stack = []
        count = 0
        for c in s:
            if c == '(':
                stack.append(c)
            else:
                if stack:
                    stack.pop()
                else:
                    count += 1
        return count + len(stack)
`

export function trace({ s = '' } = {}) {
  const cells = [...s]
  if (!cells.length) return only(cells, 'Please enter at least one parenthesis, e.g. ())(.')
  if (cells.length > 12) return only(cells, 'At most 12 parentheses.')
  if (cells.some((c) => c !== '(' && c !== ')')) return only(cells, 'Only ( and ) are allowed.')
  const { steps, snap } = makeRecorder(cells)
  const st = []
  const done = new Set()
  let count = 0
  const S = (i, o) => snap({ pointers: K(i), vars: [{ name: 'stack', value: `[${st.map((j) => cells[j]).join(' ')}]` }, { name: 'count', value: count }], ...o })
  S(null, { ...sv(cells, st, done), line: [3, 4], speaker: 'K', say: 'The stack holds left parentheses not yet matched; count tallies the right parentheses with no left one to match.' })
  for (let i = 0; i < cells.length; i++) {
    const c = cells[i]
    if (c === '(') {
      st.push(i)
      S(i, { ...sv(cells, st, done, { [i]: 'probe' }, { [st.length - 1]: 'add' }), line: [5, 6, 7], speaker: 'K', say: '( is a left parenthesis: push it and wait for a right one.' })
    } else if (st.length) {
      const top = st[st.length - 1]
      S(i, { ...sv(cells, st, done, { [i]: 'probe' }, { [st.length - 1]: 'drop' }), line: [5, 6, 8, 9, 10], speaker: 'K', mood: 'happy', say: ') arrives and there is a waiting ( in the stack: matched, pop one.' })
      st.pop()
      done.add(top)
      done.add(i)
    } else {
      count++
      done.add(i)
      S(i, { ...sv(cells, st, done, { [i]: 'conflict' }), line: [5, 6, 8, 9, 11, 12], speaker: 'K', mood: 'surprised', say: `) arrives, but the stack is empty, so there is no left parenthesis to match. We must add a ( in front: count = ${count}.` })
    }
  }
  const ans = count + st.length
  S(null, { ...sv(cells, st, done, {}, Object.fromEntries(st.map((_, k) => [k, 'conflict']))), line: 13, speaker: 'K', mood: 'happy', say: `Scan done: add ${count} left parenthesis(es) (for the extra ) ) and ${st.length} right one(s) (for the ( left in the stack): ${count} + ${st.length}. Answer = ${ans}.` })
  return steps
}
