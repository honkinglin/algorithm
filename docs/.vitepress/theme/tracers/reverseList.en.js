// (English narration)
import { makeRecorder, only } from './_kit.js'
import { chain, ptr, view, walk } from './_list.js'
const checkVals = (head, max = 8) => (head.length > max ? `At most ${max} nodes.` : null)

export const code = `class Solution:
    def reverseList(self, head: Optional[ListNode]) -> Optional[ListNode]:
        if not head or not head.next:
            return head
        prev = None
        curr = head
        while curr:
            nxt = curr.next
            curr.next = prev
            prev = curr
            curr = nxt
        return prev
`

export function trace({ head = [] } = {}) {
  const nodes = head.map(String)
  const bad = checkVals(head)
  if (bad) return only([], bad)
  const n = nodes.length
  const nx = chain(n)
  const { steps, snap } = makeRecorder([])
  const S = (o) => snap({ cells: [], ...o })
  const V = (prev, curr, nxt) => [{ name: 'prev', value: prev === null ? 'None' : nodes[prev] }, { name: 'curr', value: curr === null ? 'None' : nodes[curr] }, ...(nxt === undefined ? [] : [{ name: 'nxt', value: nxt === null ? 'None' : nodes[nxt] }])]
  if (n <= 1) {
    S({ ...view(nodes, nx), vars: [], line: n ? [3, 4] : [3, 4], speaker: 'K', mood: 'happy', say: n ? 'Only one node, nothing to reverse; return it. Answer = [' + nodes.join(',') + '].' : 'Empty list, nothing to do. Answer = [].' })
    return steps
  }
  const rev = new Set()
  let prev = null
  let curr = 0
  const marks = (c) => { const m = {}; rev.forEach((i) => { m[i] = 'add' }); if (c !== null) m[c] = 'probe'; return m }
  S({ ...view(nodes, nx, { marks: marks(0), pointers: [ptr('curr', 0)] }), vars: V(null, 0), line: [5, 6], speaker: 'K', say: `${n} children hold hands in a line, each holding the one behind. prev is still None (it will serve as “the previous one”), and curr stands on the first person ${nodes[0]}.` })
  while (curr !== null) {
    const nxt = nx[curr]
    S({ ...view(nodes, nx, { marks: marks(curr), pointers: [ptr('prev', prev), ptr('curr', curr), ptr('nxt', nxt)] }), vars: V(prev, curr, nxt), line: [7, 8], speaker: 'K', say: `First remember who is behind curr: nxt = ${nxt === null ? 'None' : nodes[nxt]}. curr.next is about to change, and without remembering we would lose the rest.` })
    nx[curr] = prev
    S({ ...view(nodes, nx, { marks: marks(curr), pointers: [ptr('prev', prev), ptr('curr', curr), ptr('nxt', nxt)], hot: [curr] }), vars: V(prev, curr, nxt), line: 9, speaker: 'K', mood: 'surprised', say: `Turn ${nodes[curr]} around: point curr.next to the previous one, prev (${prev === null ? 'None' : nodes[prev]}). The arrow flips!` })
    rev.add(curr)
    prev = curr
    curr = nxt
    S({ ...view(nodes, nx, { marks: marks(curr), pointers: [ptr('prev', prev), ptr('curr', curr)] }), vars: V(prev, curr), line: [10, 11], speaker: 'K', say: `Both pointers move on: prev = ${nodes[prev]}, curr = ${curr === null ? 'None' : nodes[curr]}.` })
  }
  const all = {}
  for (let i = 0; i < n; i++) all[i] = 'add'
  S({ ...view(nodes, nx, { marks: all, pointers: [ptr('prev', prev)] }), vars: V(prev, null), line: 12, speaker: 'K', mood: 'happy', say: `curr reached None: everyone has turned around. prev stands on the last person, the head of the new line. Answer = [${walk(nodes, nx, prev).join(',')}].` })
  return steps
}
