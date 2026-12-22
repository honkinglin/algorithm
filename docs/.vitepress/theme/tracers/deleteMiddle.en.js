// (English narration)
import { makeRecorder, only } from './_kit.js'
import { chain, ptr, view, walk } from './_list.js'
const checkVals = (head, max = 8) => (head.length > max ? `At most ${max} nodes.` : null)

export const code = `class Solution:
    def deleteMiddle(self, head: Optional[ListNode]) -> Optional[ListNode]:
        dummy = ListNode(next=head)
        slow, fast = dummy, head
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next
        slow.next = slow.next.next
        return dummy.next
`

export function trace({ head = [] } = {}) {
  if (!head.length) return only([], 'Please enter at least one node.')
  const bad = checkVals(head)
  if (bad) return only([], bad)
  const nodes = ['D', ...head.map(String)]
  const n = nodes.length
  const nx = chain(n)
  const { steps, snap } = makeRecorder([])
  const S = (o) => snap({ cells: [], ...o })
  const gone = new Set()
  const marks = (extra = {}) => { const m = { 0: 'ext' }; gone.forEach((i) => { m[i] = 'drop' }); return { ...m, ...extra } }
  const at = (i) => (i === null ? n : i) // 指针指到 null 时画在末尾的 null 上
  const nm = (i) => (i === null ? 'None' : nodes[i])
  const V = (s, f) => [{ name: 'slow', value: nm(s) }, { name: 'fast', value: nm(f) }]
  let slow = 0
  let fast = 1
  S({ ...view(nodes, nx, { marks: marks(), pointers: [ptr('slow', 0), ptr('fast', 1)] }), vars: V(0, 1), line: [3, 4], speaker: 'K', say: 'Add a sentinel D. slow stands on the sentinel and fast on the first node, so when fast reaches the end slow stops right “before the middle node”.' })
  while (fast !== null && nx[fast] !== null) {
    slow = nx[slow]
    fast = nx[nx[fast]]
    S({ ...view(nodes, nx, { marks: marks(), pointers: [ptr('slow', at(slow)), ptr('fast', at(fast))] }), vars: V(slow, fast), line: [5, 6, 7], speaker: 'K', say: `slow takes 1 step to ${nm(slow)}, fast takes 2 steps to ${nm(fast)}.` })
  }
  const mid = nx[slow]
  nx[slow] = nx[mid]
  gone.add(mid)
  S({ ...view(nodes, nx, { marks: marks({ [slow]: 'probe' }), pointers: [ptr('slow', at(slow)), ptr('fast', at(fast))], hot: [slow] }), vars: V(slow, fast), line: 8, speaker: 'K', mood: 'surprised', say: `fast has reached the end (fast.next is None or fast itself is None). ${nodes[mid]} after slow is the middle node: slow.next = slow.next.next skips it.` })
  const res = walk(nodes, nx, 0).slice(1)
  S({ ...view(nodes, nx, { marks: marks(), pointers: [] }), vars: V(slow, fast), line: 9, speaker: 'K', mood: 'happy', say: `Return dummy.next, the first node after the sentinel. Answer = [${res.join(',')}].` })
  return steps
}
