// (English narration)
import { makeRecorder, only } from './_kit.js'
import { chain, ptr, view, at, nm } from './_list.js'
const checkVals = (head, max = 8) => (head.length > max ? `At most ${max} nodes.` : null)

export const code = `class Solution:
    def isPalindrome(self, head: Optional[ListNode]) -> bool:
        stack = []
        slow, fast = head, head
        while fast and fast.next:
            stack.append(slow.val)
            slow = slow.next
            fast = fast.next.next
        if fast:
            slow = slow.next
        while slow:
            if stack.pop() != slow.val:
                return False
            slow = slow.next
        return True
`

export function trace({ head = [] } = {}) {
  if (!head.length) return only([], 'Please enter at least one node.')
  const bad = checkVals(head)
  if (bad) return only([], bad)
  const nodes = head.map(String)
  const n = nodes.length
  const nx = chain(n)
  const { steps, snap } = makeRecorder([])
  const st = []
  const S = (o, topKind) => snap({ cells: [], ...o, stack: { items: [...st], marks: st.length && topKind ? { [st.length - 1]: topKind } : {}, label: 'first half' } })
  let slow = 0
  let fast = 0
  const P = () => [ptr('slow', at(slow, n)), ptr('fast', at(fast, n))]
  const V = () => [{ name: 'slow', value: nm(nodes, slow) }, { name: 'fast', value: nm(nodes, fast) }]
  const pushed = {}
  const M = (extra = {}) => ({ ...pushed, ...extra })
  S({ ...view(nodes, nx, { pointers: P() }), vars: V(), line: [3, 4], speaker: 'K', say: 'A palindrome reads the same both ways. A list cannot go back, so while finding the middle, push the first half onto a stack: the top then gives the “backwards” order. slow and fast both start at the head.' })
  while (fast !== null && nx[fast] !== null) {
    st.push(nodes[slow])
    pushed[slow] = 'add'
    S({ ...view(nodes, nx, { marks: M({ [slow]: 'probe' }), pointers: P() }), vars: V(), line: [5, 6], speaker: 'K', say: `Push ${nodes[slow]} that slow points at.` }, 'add')
    slow = nx[slow]
    fast = nx[nx[fast]]
    S({ ...view(nodes, nx, { marks: M(), pointers: P() }), vars: V(), line: [7, 8], speaker: 'K', say: `slow takes 1 step to ${nm(nodes, slow)}, fast takes 2 to ${nm(nodes, fast)}.` })
  }
  if (fast !== null) {
    slow = nx[slow]
    S({ ...view(nodes, nx, { marks: M(), pointers: P() }), vars: V(), line: [9, 10], speaker: 'K', mood: 'surprised', say: `fast stops on the last node (not None), so the length is odd: the middle one needs no comparison, so slow takes one more step to ${nm(nodes, slow)}.` })
  }
  while (slow !== null) {
    const top = st.pop()
    const ok = top === nodes[slow]
    if (!ok) {
      st.push(top)
      S({ ...view(nodes, nx, { marks: M({ [slow]: 'conflict' }), pointers: P() }), vars: V(), line: [11, 12, 13], speaker: 'K', mood: 'surprised', say: `Pop ${top}; it differs from slow's ${nodes[slow]}! Not a palindrome. Answer = false.` }, 'conflict')
      return steps
    }
    S({ ...view(nodes, nx, { marks: M({ [slow]: 'add' }), pointers: P() }), vars: V(), line: [11, 12], speaker: 'K', say: `Pop ${top}; it equals slow's ${nodes[slow]}.` })
    slow = nx[slow]
    S({ ...view(nodes, nx, { marks: M(), pointers: P() }), vars: V(), line: 14, speaker: 'K', say: `slow moves to ${nm(nodes, slow)}.` })
  }
  S({ ...view(nodes, nx, { marks: M(), pointers: P() }), vars: V(), line: 15, speaker: 'K', mood: 'happy', say: 'The whole second half matched and the stack is exactly empty. Answer = true.' })
  return steps
}
