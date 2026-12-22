// (English narration)
import { makeRecorder, only } from './_kit.js'
import { chain, ptr, view, walk } from './_list.js'
const checkVals = (head, max = 8) => (head.length > max ? `At most ${max} nodes.` : null)

export const code = `class Solution:
    def removeElements(self, head: Optional[ListNode], val: int) -> Optional[ListNode]:
        dummy = ListNode(next=head)
        prev = dummy
        curr = head
        while curr:
            if curr.val == val:
                prev.next = curr.next
            else:
                prev = curr
            curr = curr.next
        return dummy.next
`

export function trace({ head = [], val = 0 } = {}) {
  const bad = checkVals(head)
  if (bad) return only([], bad)
  const nodes = ['D', ...head.map(String)] // 0 号是哨兵
  const n = nodes.length
  const nx = chain(n)
  const { steps, snap } = makeRecorder([])
  const S = (o) => snap({ cells: [], ...o })
  const gone = new Set()
  const marks = (extra = {}) => { const m = { 0: 'ext' }; gone.forEach((i) => { m[i] = 'drop' }); return { ...m, ...extra } }
  const V = (p, c) => [{ name: 'val', value: val }, { name: 'prev', value: nodes[p] }, { name: 'curr', value: c === null ? 'None' : nodes[c] }]
  const out = () => walk(nodes, nx, 0).slice(1)
  let prev = 0
  let curr = n > 1 ? 1 : null
  S({ ...view(nodes, nx, { marks: marks(), pointers: [ptr('prev', 0), ptr('curr', curr)] }), vars: V(0, curr), line: [3, 4, 5], speaker: 'K', say: `First put a sentinel D (dummy) at the front, so even if the first person must be removed there is a prev to hold hands with. prev is on D, curr on the first person. The value to remove is ${val}.` })
  while (curr !== null) {
    if (nodes[curr] === String(val)) {
      nx[prev] = nx[curr]
      gone.add(curr)
      S({ ...view(nodes, nx, { marks: marks({ [curr]: 'drop' }), pointers: [ptr('prev', prev), ptr('curr', curr)], hot: [prev] }), vars: V(prev, curr), line: [6, 7, 8, 10], speaker: 'K', mood: 'surprised', say: `curr's value ${nodes[curr]} is the one to remove: point prev.next straight to curr.next to skip it. prev stays; curr moves on.` })
    } else {
      S({ ...view(nodes, nx, { marks: marks({ [curr]: 'probe' }), pointers: [ptr('prev', curr), ptr('curr', curr)] }), vars: V(curr, curr), line: [6, 7, 9, 10], speaker: 'K', say: `${nodes[curr]} is not the value to remove, keep it. prev follows onto ${nodes[curr]}; curr moves on.` })
      prev = curr
    }
    curr = nx[curr]
  }
  S({ ...view(nodes, nx, { marks: marks(), pointers: [ptr('prev', prev)] }), vars: V(prev, null), line: 11, speaker: 'K', mood: 'happy', say: `curr reached None, all checked. Return dummy.next, the first one after the sentinel. Answer = [${out().join(',')}].` })
  return steps
}
