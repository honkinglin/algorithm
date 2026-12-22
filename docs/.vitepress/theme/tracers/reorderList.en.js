// (English narration)
import { makeRecorder, only } from './_kit.js'
import { chain, ptr, view, walk, at, nm } from './_list.js'
const checkVals = (head, max = 8) => (head.length > max ? `At most ${max} nodes.` : null)

export const code = `class Solution:
    def reorderList(self, head: Optional[ListNode]) -> None:
        slow, fast = head, head
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next
        prev, curr = None, slow
        while curr:
            nxt = curr.next
            curr.next = prev
            prev = curr
            curr = nxt
        head1, head2 = head, prev
        while head2.next:
            nxt1, nxt2 = head1.next, head2.next
            head1.next = head2
            head2.next = nxt1
            head1, head2 = nxt1, nxt2
`

export function trace({ head = [] } = {}) {
  if (!head.length) return only([], 'Please enter at least one node.')
  const bad = checkVals(head)
  if (bad) return only([], bad)
  const nodes = head.map(String)
  const n = nodes.length
  const nx = chain(n)
  const { steps, snap } = makeRecorder([])
  const S = (o) => snap({ cells: [], ...o })
  const out = () => walk(nodes, nx, 0).join(',')
  let slow = 0, fast = 0
  S({ ...view(nodes, nx, { pointers: [ptr('slow', 0), ptr('fast', 0)] }), vars: [], line: 3, speaker: 'K', say: 'Step 1: find the middle. slow takes 1 step, fast takes 2; when fast reaches the end slow is in the middle.' })
  while (fast !== null && nx[fast] !== null) {
    slow = nx[slow]
    fast = nx[nx[fast]]
    S({ ...view(nodes, nx, { pointers: [ptr('slow', slow), ptr('fast', at(fast, n))] }), vars: [], line: [4, 5, 6], speaker: 'K', say: `slow moves to ${nodes[slow]}, fast to ${nm(nodes, fast)}.` })
  }
  const mid = slow
  const m2 = () => { const m = {}; for (let i = mid; i < n; i++) m[i] = 'warn'; return m }
  S({ ...view(nodes, nx, { marks: m2(), pointers: [ptr('mid', mid)] }), vars: [], line: 7, speaker: 'K', mood: 'happy', say: `fast has reached the end and slow stops at the middle ${nodes[mid]}. The second half from there (yellow) will be reversed.` })
  let prev = null, curr = mid
  while (curr !== null) {
    const nxt = nx[curr]
    nx[curr] = prev
    S({ ...view(nodes, nx, { marks: m2(), pointers: [ptr('prev', prev), ptr('curr', curr), ptr('nxt', at(nxt, n))], hot: [curr] }), vars: [], line: [8, 9, 10], speaker: 'K', mood: 'surprised', say: `Step 2: reverse the second half (as in 206). Turn ${nodes[curr]} around to point at ${nm(nodes, prev)}.` })
    prev = curr
    curr = nxt
  }
  S({ ...view(nodes, nx, { marks: m2(), pointers: [ptr('head1', 0), ptr('head2', prev)] }), vars: [], line: 13, speaker: 'K', mood: 'happy', say: `The second half is reversed: ${nodes[prev]} is its head, ending at the middle ${nodes[mid]}. Step 3: head1 starts at the front, head2 at the head of the second half; interleave them.` })
  let h1 = 0, h2 = prev
  while (nx[h2] !== null) {
    const n1 = nx[h1], n2 = nx[h2]
    nx[h1] = h2
    nx[h2] = n1
    S({ ...view(nodes, nx, { marks: m2(), pointers: [ptr('head1', h1), ptr('head2', h2), ptr('nxt1', n1), ptr('nxt2', n2)], hot: [h1, h2] }), vars: [], line: [14, 15, 16, 17], speaker: 'K', mood: 'surprised', say: `head1.next = head2 (${nodes[h1]}→${nodes[h2]}), head2.next = nxt1 (${nodes[h2]}→${nodes[n1]}): the two parts are woven together.` })
    h1 = n1
    h2 = n2
    S({ ...view(nodes, nx, { marks: m2(), pointers: [ptr('head1', h1), ptr('head2', h2)] }), vars: [], line: 18, speaker: 'K', say: `head1 = ${nodes[h1]}, head2 = ${nodes[h2]}, continue.` })
  }
  S({ ...view(nodes, nx, { marks: m2(), pointers: [ptr('head1', h1), ptr('head2', h2)] }), vars: [], line: 14, speaker: 'K', mood: 'happy', say: `head2.next is None: head2 has reached the middle and the merge is done. Answer = [${out()}].` })
  return steps
}
