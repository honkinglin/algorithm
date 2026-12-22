// (English narration)
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def addTwoNumbers(self, l1: Optional[ListNode], l2: Optional[ListNode]) -> Optional[ListNode]:
        dummy = ListNode(0)
        curr = dummy
        carry = 0
        while l1 or l2 or carry:
            val1 = l1.val if l1 else 0
            val2 = l2.val if l2 else 0
            total = val1 + val2 + carry
            carry = total // 10
            node_val = total % 10
            curr.next = ListNode(node_val)
            curr = curr.next
            if l1:
                l1 = l1.next
            if l2:
                l2 = l2.next
        return dummy.next
`

export function trace({ l1 = [], l2 = [] } = {}) {
  if (!l1.length || !l2.length) return only([], 'Both lists need at least one node.')
  if (l1.length > 5 || l2.length > 5) return only([], 'Each list has at most 5 nodes.')
  if ([...l1, ...l2].some((v) => v < 0 || v > 9)) return only([], 'Each node must be a single digit from 0 to 9.')
  const { steps, snap } = makeRecorder([])
  const res = ['D']
  let i1 = 0, i2 = 0, carry = 0
  const A = l1.map(String), B = l2.map(String)
  const at = (i, n) => (i >= n ? n : i)
  const frame = (hot, hotRes) => {
    const m1 = {}, m2 = {}, mr = { 0: 'ext' }
    for (let i = 0; i < i1; i++) m1[i] = 'drop'
    for (let i = 0; i < i2; i++) m2[i] = 'drop'
    if (i1 < A.length) m1[i1] = 'probe'
    if (i2 < B.length) m2[i2] = 'probe'
    for (let i = 1; i < res.length; i++) mr[i] = 'add'
    return {
      lists: [
        { label: 'l1', nodes: A, marks: m1, pointers: [{ name: 'l1', index: at(i1, A.length) }] },
        { label: 'l2', nodes: B, marks: m2, pointers: [{ name: 'l2', index: at(i2, B.length) }] },
        { label: 'sum', nodes: [...res], marks: mr, pointers: [{ name: 'curr', index: res.length - 1 }], hot: hotRes ? [res.length - 2] : [] },
      ],
    }
  }
  const S = (o) => snap({ cells: [], ...o })
  const V = (extra = []) => [{ name: 'carry', value: carry }, ...extra]
  S({ ...frame(), vars: V(), line: [3, 4, 5], speaker: 'K', say: 'The digits are stored in reverse: the first node is the ones place, so we can add from the ones like column addition. Put a sentinel D first (also the start of the sum list), curr follows it, and carry = 0.' })
  while (i1 < A.length || i2 < B.length || carry) {
    const v1 = i1 < A.length ? l1[i1] : 0
    const v2 = i2 < B.length ? l2[i2] : 0
    const total = v1 + v2 + carry
    const oldCarry = carry
    carry = Math.floor(total / 10)
    const d = total % 10
    S({ ...frame(), vars: [{ name: 'val1', value: v1 }, { name: 'val2', value: v2 }, { name: 'carry (old)', value: oldCarry }, { name: 'total', value: total }], line: [6, 7, 8, 9], speaker: 'K', mood: total >= 10 ? 'surprised' : 'calm', say: `This place: ${i1 < A.length ? v1 : 'no node, count 0'} + ${i2 < B.length ? v2 : 'no node, count 0'} + carry ${oldCarry} = ${total}${total >= 10 ? ', which reaches 10' : ''}.` })
    res.push(String(d))
    if (i1 < A.length) i1++
    if (i2 < B.length) i2++
    S({ ...frame(true), vars: V([{ name: 'node_val', value: d }]), line: [10, 11, 12, 13, 14, 15, 16, 17], speaker: 'K', mood: 'happy', say: `Write ${d} (total % 10) and carry ${carry} (total // 10). Append ${d} to the sum; l1 and l2 both move on.` })
  }
  S({ ...frame(), vars: V(), line: 18, speaker: 'K', mood: 'happy', say: `l1 and l2 are finished and the carry is 0. Return dummy.next. Answer = [${res.slice(1).join(',')}].` })
  return steps
}
