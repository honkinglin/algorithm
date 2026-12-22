// (English narration)
import { makeRecorder, only } from './_kit.js'
import { chain, ptr, view, walk, at, nm } from './_list.js'
const checkVals = (head, max = 8) => (head.length > max ? `At most ${max} nodes.` : null)

export const code = `class Solution:
    def deleteDuplicates(self, head: Optional[ListNode]) -> Optional[ListNode]:
        dummy = ListNode(next=head)
        prev = dummy
        curr = head
        while curr and curr.next:
            if curr.val == curr.next.val:
                dup_val = curr.val
                while curr and curr.val == dup_val:
                    curr = curr.next
                prev.next = curr
            else:
                prev = curr
                curr = curr.next
        return dummy.next
`

export function trace({ head = [] } = {}) {
  const bad = checkVals(head) || (head.some((v, i) => i && v < head[i - 1]) ? 'The list must be sorted in ascending order (duplicates allowed).' : null)
  if (bad) return only([], bad)
  const nodes = ['D', ...head.map(String)]
  const n = nodes.length
  const nx = chain(n)
  const { steps, snap } = makeRecorder([])
  const S = (o) => snap({ cells: [], ...o })
  const gone = new Set()
  const marks = (extra = {}) => { const m = { 0: 'ext' }; gone.forEach((i) => { m[i] = 'drop' }); return { ...m, ...extra } }
  const V = (p, c) => [{ name: 'prev', value: nodes[p] }, { name: 'curr', value: nm(nodes, c) }]
  const P = (p, c) => [ptr('prev', p), ptr('curr', at(c, n))]
  let prev = 0
  let curr = n > 1 ? 1 : null
  S({ ...view(nodes, nx, { marks: marks(), pointers: P(0, curr) }), vars: V(0, curr), line: [3, 4, 5], speaker: 'K', say: 'Repeated numbers are removed “as a whole group”, leaving none, so the head may go too: put a sentinel D first. prev stands on D (the last one confirmed to stay), curr on the first person.' })
  while (curr !== null && nx[curr] !== null) {
    if (nodes[curr] === nodes[nx[curr]]) {
      const dup = nodes[curr]
      S({ ...view(nodes, nx, { marks: marks({ [curr]: 'conflict', [nx[curr]]: 'conflict' }), pointers: P(prev, curr) }), vars: V(prev, curr), line: [7, 8], speaker: 'K', mood: 'surprised', say: `${nodes[curr]} equals the next ${nodes[nx[curr]]}: this number repeats and the whole group must go. Remember it: dup_val = ${dup}.` })
      while (curr !== null && nodes[curr] === dup) {
        gone.add(curr)
        curr = nx[curr]
        S({ ...view(nodes, nx, { marks: marks(), pointers: P(prev, curr) }), vars: V(prev, curr), line: [9, 10], speaker: 'K', say: `curr skips a ${dup}${curr !== null && nodes[curr] === dup ? '; the next is still one' : '; the next is not'}.` })
      }
      nx[prev] = curr
      S({ ...view(nodes, nx, { marks: marks(), pointers: P(prev, curr), hot: [prev] }), vars: V(prev, curr), line: 11, speaker: 'K', mood: 'happy', say: `The whole group of ${dup} is skipped: prev.next = curr, so prev grabs the first non-duplicate directly. prev stays.` })
    } else {
      S({ ...view(nodes, nx, { marks: marks({ [curr]: 'add' }), pointers: P(prev, curr) }), vars: V(prev, curr), line: [7, 12, 13, 14], speaker: 'K', say: `${nodes[curr]} differs from the next ${nodes[nx[curr]]}, so ${nodes[curr]} is confirmed to stay. prev and curr move on together.` })
      prev = curr
      curr = nx[curr]
    }
  }
  S({ ...view(nodes, nx, { marks: marks(), pointers: P(prev, curr) }), vars: V(prev, curr), line: 15, speaker: 'K', mood: 'happy', say: `curr reached the end (or only one is left, which cannot be a duplicate). Return dummy.next. Answer = [${walk(nodes, nx, 0).slice(1).join(',')}].` })
  return steps
}
