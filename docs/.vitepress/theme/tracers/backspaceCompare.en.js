// (English narration)
import { makeRecorder, only } from './_kit.js'
import { sv, K, show } from './_stack.js'
const text = (items) => (items.length ? items.join('') : 'empty string')

export const code = `class Solution:
    def backspaceCompare(self, s: str, t: str) -> bool:
        def build(string):
            stack = []
            for c in string:
                if c == '#':
                    if stack:
                        stack.pop()
                else:
                    stack.append(c)
            return stack

        return build(s) == build(t)
`

export function trace({ s = '', t = '' } = {}) {
  if (!s.length || !t.length) return only([...s], 's and t each need at least one character.')
  if (s.length > 10 || t.length > 10) return only([...s], 's and t each have at most 10 characters.')
  if (!/^[a-z#]+$/.test(s + t)) return only([...s], 'Only lowercase letters and # are allowed.')
  const out = {}
  const first = { cells: [...s] }
  const { steps, snap } = makeRecorder(first.cells)

  const build = (str, name) => {
    const cells = [...str]
    const st = []
    const done = new Set()
    const S = (i, o) => snap({ cells, pointers: K(i), vars: [{ name: 'string', value: name }, { name: 'stack', value: show(st.map((j) => cells[j])) }], ...o })
    S(null, { ...sv(cells, st, done), line: [3, 4], speaker: 'K', say: `${name === 's' ? 'First' : 'Then'} give ${name} = ${str} an editor (an empty stack): letters are typed onto it and # is backspace.` })
    for (let i = 0; i < cells.length; i++) {
      const c = cells[i]
      if (c !== '#') {
        st.push(i)
        S(i, { ...sv(cells, st, done, { [i]: 'probe' }, { [st.length - 1]: 'add' }), line: [5, 6, 9, 10], speaker: 'K', say: `${c} is a normal letter: type it (push it).` })
      } else if (st.length) {
        const top = st[st.length - 1]
        S(i, { ...sv(cells, st, done, { [i]: 'probe' }, { [st.length - 1]: 'drop' }), line: [5, 6, 7, 8], speaker: 'K', mood: 'surprised', say: `# is backspace: delete the ${cells[top]} just typed (pop the top).` })
        st.pop()
        done.add(top)
        done.add(i)
      } else {
        done.add(i)
        S(i, { ...sv(cells, st, done), line: [5, 6, 7], speaker: 'K', say: '# is backspace, but the editor is empty, so nothing happens.' })
      }
    }
    const res = st.map((j) => cells[j])
    S(null, { ...sv(cells, st, done), line: 11, speaker: 'K', mood: 'happy', say: `${name} is fully typed; the screen shows “${text(res)}”.` })
    return res
  }

  const a = build(s, 's')
  const b = build(t, 't')
  const ok = a.join('') === b.join('')
  const cells = [...t]
  snap({
    cells, pointers: [], marks: {}, stack: { items: b, marks: {} }, line: 13, speaker: 'K', mood: ok ? 'happy' : 'surprised',
    vars: [{ name: 'build(s)', value: show(a) }, { name: 'build(t)', value: show(b) }],
    say: `The two editors show: s → “${text(a)}”, t → “${text(b)}”, ${ok ? 'identical' : 'different'}. Answer = ${ok}.`,
  })
  return steps
}
