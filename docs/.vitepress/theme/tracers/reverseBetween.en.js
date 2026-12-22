// (English narration)
import { makeRecorder, only } from './_kit.js'
import { chain, ptr, view, walk, at, nm } from './_list.js'
const checkVals = (head, max = 8) => (head.length > max ? `At most ${max} nodes.` : null)

export const code = `class Solution:
    def reverseBetween(self, head: Optional[ListNode], left: int, right: int) -> Optional[ListNode]:
        dummy = ListNode(0, head)
        p0 = dummy
        for _ in range(left - 1):
            p0 = p0.next
        prev, curr = None, p0.next
        for _ in range(right - left + 1):
            nxt = curr.next
            curr.next = prev
            prev = curr
            curr = nxt
        p0.next.next = curr
        p0.next = prev
        return dummy.next
`

export function trace({ head = [], left = 1, right = 1 } = {}) {
  if (!head.length) return only([], 'Please enter at least one node.')
  const bad = checkVals(head)
  if (bad) return only([], bad)
  if (!(left >= 1 && left <= right && right <= head.length)) return only([], '1 ≤ left ≤ right ≤ number of nodes is required.')
  const nodes = ['D', ...head.map(String)]
  const n = nodes.length
  const nx = chain(n)
  const { steps, snap } = makeRecorder([])
  const S = (o) => snap({ cells: [], ...o })
  const rev = new Set()
  const marks = (extra = {}) => { const m = { 0: 'ext' }; rev.forEach((i) => { m[i] = 'add' }); return { ...m, ...extra } }
  const V = (p0, prev, curr) => [{ name: 'p0', value: nodes[p0] }, ...(prev === undefined ? [] : [{ name: 'prev', value: nm(nodes, prev) }, { name: 'curr', value: nm(nodes, curr) }])]
  let p0 = 0
  S({ ...view(nodes, nx, { marks: marks(), pointers: [ptr('p0', 0)] }), vars: V(0), line: [3, 4], speaker: 'K', say: `Reverse only people ${left} to ${right}. Put a sentinel D first (so reversing from the 1st also works); p0 starts on D and must walk to “the one before the reversed part”.` })
  for (let i = 0; i < left - 1; i++) {
    p0 = nx[p0]
    S({ ...view(nodes, nx, { marks: marks(), pointers: [ptr('p0', p0)] }), vars: V(p0), line: [5, 6], speaker: 'K', say: `p0 steps forward to ${nodes[p0]}.` })
  }
  let prev = null
  let curr = nx[p0]
  S({ ...view(nodes, nx, { marks: marks({ [curr]: 'probe' }), pointers: [ptr('p0', p0), ptr('curr', curr)] }), vars: V(p0, null, curr), line: 7, speaker: 'K', say: `p0 is in place at ${nodes[p0]}; ${nodes[curr]} after it is the first of the part to reverse. From here, reverse ${right - left + 1} people the way of Reverse Linked List (206).` })
  for (let k = 0; k < right - left + 1; k++) {
    const nxt = nx[curr]
    nx[curr] = prev
    rev.add(curr)
    S({ ...view(nodes, nx, { marks: marks({ [curr]: 'probe' }), pointers: [ptr('p0', p0), ptr('prev', prev), ptr('curr', curr), ptr('nxt', nxt === null ? n : nxt)], hot: [curr] }), vars: V(p0, prev, curr), line: [8, 9, 10], speaker: 'K', mood: 'surprised', say: `First remember nxt = ${nm(nodes, nxt)}, then turn ${nodes[curr]} around: its next becomes ${nm(nodes, prev)}.` })
    prev = curr
    curr = nxt
    S({ ...view(nodes, nx, { marks: marks(), pointers: [ptr('p0', p0), ptr('prev', prev), ptr('curr', at(curr, n))] }), vars: V(p0, prev, curr), line: [11, 12], speaker: 'K', say: `prev and curr move on together: prev = ${nodes[prev]}, curr = ${nm(nodes, curr)}.` })
  }
  const first = nx[p0]
  nx[first] = curr
  S({ ...view(nodes, nx, { marks: marks(), pointers: [ptr('p0', p0), ptr('prev', prev), ptr('curr', at(curr, n))], hot: [first] }), vars: V(p0, prev, curr), line: 13, speaker: 'K', mood: 'surprised', say: `Reversal done. The old first of the part, ${nodes[first]}, is now its last, so connect it to the untouched rest: p0.next.next = curr (${nm(nodes, curr)}).` })
  nx[p0] = prev
  S({ ...view(nodes, nx, { marks: marks(), pointers: [ptr('p0', p0), ptr('prev', prev), ptr('curr', at(curr, n))], hot: [p0] }), vars: V(p0, prev, curr), line: 14, speaker: 'K', say: `Then connect p0 to the new head of the part: p0.next = prev (${nodes[prev]}). Both ends are joined.` })
  S({ ...view(nodes, nx, { marks: marks(), pointers: [] }), vars: V(p0, prev, curr), line: 15, speaker: 'K', mood: 'happy', say: `Return dummy.next. Answer = [${walk(nodes, nx, 0).slice(1).join(',')}].` })
  return steps
}
