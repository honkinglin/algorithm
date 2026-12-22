// (English narration)
import { makeRecorder, only } from './_kit.js'
import { chain, ptr, view, walk, at, nm } from './_list.js'
const checkVals = (head, max = 8) => (head.length > max ? `At most ${max} nodes.` : null)

export const code = `class Solution:
    def oddEvenList(self, head: Optional[ListNode]) -> Optional[ListNode]:
        if not head:
            return head
        odd = head
        even_head = head.next
        even = even_head
        while even and even.next:
            odd.next = even.next
            odd = odd.next
            even.next = odd.next
            even = even.next
        odd.next = even_head
        return head
`

export function trace({ head = [] } = {}) {
  const bad = checkVals(head)
  if (bad) return only([], bad)
  const nodes = head.map(String)
  const n = nodes.length
  const nx = chain(n)
  const { steps, snap } = makeRecorder([])
  const S = (o) => snap({ cells: [], ...o })
  if (!n) { S({ ...view(nodes, nx), vars: [], line: [3, 4], speaker: 'K', say: 'Empty list, return it. Answer = [].' }); return steps }
  const marks = () => { const m = {}; nodes.forEach((_, i) => { m[i] = i % 2 === 0 ? 'add' : 'warn' }); return m }
  const eh = n > 1 ? 1 : null
  let odd = 0
  let even = eh
  const P = () => [ptr('odd', odd), ptr('even', at(even, n)), ptr('even_head', at(eh, n))]
  const V = () => [{ name: 'odd', value: nodes[odd] }, { name: 'even', value: nm(nodes, even) }]
  S({ ...view(nodes, nx, { marks: marks(), pointers: P() }), vars: V(), line: [5, 6, 7], speaker: 'K', say: 'Green are the 1st, 3rd, 5th... people (odd positions), yellow the 2nd, 4th, 6th... (even). odd is on the first, even on the second, and even_head remembers the head of the even line for joining at the end.' })
  while (even !== null && nx[even] !== null) {
    nx[odd] = nx[even]
    S({ ...view(nodes, nx, { marks: marks(), pointers: P(), hot: [odd] }), vars: V(), line: 9, speaker: 'K', mood: 'surprised', say: `odd.next = even.next: ${nodes[odd]} steps over ${nodes[even]} and grabs the next odd-position person ${nodes[nx[odd]]}.` })
    odd = nx[odd]
    nx[even] = nx[odd]
    even = nx[even]
    S({ ...view(nodes, nx, { marks: marks(), pointers: P(), hot: [odd] }), vars: V(), line: [10, 11, 12], speaker: 'K', say: `odd moves to ${nodes[odd]}; even.next = odd.next, so the even person steps over it too and grabs the next even one; even moves to ${nm(nodes, even)}.` })
  }
  nx[odd] = eh
  S({ ...view(nodes, nx, { marks: marks(), pointers: P(), hot: [odd] }), vars: V(), line: 13, speaker: 'K', mood: 'surprised', say: `Both lines are linked. Join the tail of the odd line ${nodes[odd]} to the head of the even line: odd.next = even_head.` })
  S({ ...view(nodes, nx, { marks: marks(), pointers: [ptr('head', 0)] }), vars: V(), line: 14, speaker: 'K', mood: 'happy', say: `The head is unchanged; return head. Answer = [${walk(nodes, nx, 0).join(',')}].` })
  return steps
}
