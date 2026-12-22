// (English narration)
import { makeRecorder, only } from './_kit.js'
import { chain, ptr, view, walk } from './_list.js'
const checkVals = (head, max = 8) => (head.length > max ? `At most ${max} nodes.` : null)

export const code = `class Solution:
    def deleteDuplicates(self, head: Optional[ListNode]) -> Optional[ListNode]:
        curr = head
        while curr and curr.next:
            if curr.val == curr.next.val:
                curr.next = curr.next.next
            else:
                curr = curr.next
        return head
`

export function trace({ head = [] } = {}) {
  const nodes = head.map(String)
  const bad = checkVals(head) || (head.some((v, i) => i && v < head[i - 1]) ? 'The list must be sorted in ascending order (duplicates allowed).' : null)
  if (bad) return only([], bad)
  const n = nodes.length
  const nx = chain(n)
  const { steps, snap } = makeRecorder([])
  const S = (o) => snap({ cells: [], ...o })
  const gone = new Set()
  const marks = (extra = {}) => { const m = {}; gone.forEach((i) => { m[i] = 'drop' }); return { ...m, ...extra } }
  const V = (c) => [{ name: 'curr', value: c === null ? 'None' : nodes[c] }]
  if (!n) { S({ ...view(nodes, nx), vars: [], line: [3, 4, 9], speaker: 'K', say: 'Empty list, return it. Answer = [].' }); return steps }
  let curr = 0
  S({ ...view(nodes, nx, { pointers: [ptr('head', 0), ptr('curr', 0)] }), vars: V(0), line: 3, speaker: 'K', say: 'In a sorted list equal numbers are next to each other. curr starts at the head and each time looks only at itself and the one after.' })
  while (curr !== null && nx[curr] !== null) {
    const nn = nx[curr]
    if (nodes[curr] === nodes[nn]) {
      const after = nx[nn]
      nx[curr] = after
      gone.add(nn)
      S({ ...view(nodes, nx, { marks: marks({ [curr]: 'probe' }), pointers: [ptr('head', 0), ptr('curr', curr)], hot: [curr] }), vars: V(curr), line: [4, 5, 6], speaker: 'K', mood: 'surprised', say: `${nodes[curr]} equals the next ${nodes[nn]}: point curr.next to curr.next.next to skip the duplicate. curr stays, because the new next may also be a duplicate.` })
    } else {
      S({ ...view(nodes, nx, { marks: marks({ [curr]: 'probe', [nn]: 'probe' }), pointers: [ptr('head', 0), ptr('curr', curr)] }), vars: V(curr), line: [4, 5, 7, 8], speaker: 'K', say: `${nodes[curr]} differs from the next ${nodes[nn]}: no duplicate, so curr moves to ${nodes[nn]}.` })
      curr = nn
    }
  }
  const res = walk(nodes, nx, 0)
  S({ ...view(nodes, nx, { marks: marks(), pointers: [ptr('head', 0), ptr('curr', curr)] }), vars: V(curr), line: 9, speaker: 'K', mood: 'happy', say: `curr is on the last node with nothing after it, so the loop ends. The head is unchanged; return head. Answer = [${res.join(',')}].` })
  return steps
}
