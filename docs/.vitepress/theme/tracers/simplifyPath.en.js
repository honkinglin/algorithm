// (English narration)
import { makeRecorder, only } from './_kit.js'
import { sv, K, show } from './_stack.js'

export const code = `class Solution:
    def simplifyPath(self, path: str) -> str:
        stack = []
        for part in path.split('/'):
            if part == "" or part == ".":
                continue
            if part == "..":
                if stack:
                    stack.pop()
            else:
                stack.append(part)
        return "/" + "/".join(stack)
`

export function trace({ path = '' } = {}) {
  if (!path.startsWith('/')) return only([], 'The path must start with /, e.g. /home/../a/.')
  if (path.length > 24) return only([], 'The path has at most 24 characters.')
  if (!/^[a-z./]+$/.test(path)) return only([], 'Only lowercase letters, . and / are allowed.')
  const parts = path.split('/')
  if (parts.length > 12) return only([], 'Too many slashes; at most 12 parts.')
  const cells = parts.map((p) => (p === '' ? '""' : p))
  const { steps, snap } = makeRecorder(cells)
  const st = []
  const done = new Set()
  const S = (i, o) => snap({ pointers: K(i), vars: [{ name: 'stack', value: show(st.map((j) => parts[j])) }], ...o })
  S(null, { ...sv(cells, st, done), line: [3, 4], speaker: 'K', say: `Split the path on / into parts: ${cells.join('  ')}. The stack holds “which level we are on now”; bottom to top is the path.` })
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i]
    if (p === '' || p === '.') {
      done.add(i)
      S(i, { ...sv(cells, st, done, { [i]: 'probe' }), line: [4, 5, 6], speaker: 'K', say: p === '' ? 'An empty part (from repeated or leading/trailing slashes): ignore.' : '. is the current directory: stay put, ignore.' })
    } else if (p === '..') {
      if (st.length) {
        const top = st[st.length - 1]
        S(i, { ...sv(cells, st, done, { [i]: 'probe' }, { [st.length - 1]: 'drop' }), line: [4, 5, 7, 8, 9], speaker: 'K', mood: 'surprised', say: `.. goes up one level: leave ${parts[top]} (pop the top).` })
        st.pop()
        done.add(top)
        done.add(i)
      } else {
        done.add(i)
        S(i, { ...sv(cells, st, done, { [i]: 'warn' }), line: [4, 5, 7, 8], speaker: 'K', mood: 'surprised', say: '.. wants to go up, but we are already at the root, so nothing happens.' })
      }
    } else {
      st.push(i)
      S(i, { ...sv(cells, st, done, { [i]: 'probe' }, { [st.length - 1]: 'add' }), line: [4, 5, 7, 10, 11], speaker: 'K', say: `${p} is an ordinary name: enter that folder (push).` })
    }
  }
  const res = '/' + st.map((j) => parts[j]).join('/')
  S(null, { ...sv(cells, st, done), line: 12, speaker: 'K', mood: 'happy', say: `Done walking. Join the stack bottom to top with / and add the root / in front. Answer = ${res}.` })
  return steps
}
