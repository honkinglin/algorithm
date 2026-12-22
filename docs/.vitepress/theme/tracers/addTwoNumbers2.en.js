// (English narration)
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def addTwoNumbers(self, l1: Optional[ListNode], l2: Optional[ListNode]) -> Optional[ListNode]:
        stack1, stack2 = [], []
        while l1:
            stack1.append(l1.val)
            l1 = l1.next
        while l2:
            stack2.append(l2.val)
            l2 = l2.next
        carry = 0
        head = None
        while stack1 or stack2 or carry:
            val1 = stack1.pop() if stack1 else 0
            val2 = stack2.pop() if stack2 else 0
            total = val1 + val2 + carry
            carry = total // 10
            node_val = total % 10
            new_node = ListNode(node_val)
            new_node.next = head
            head = new_node
        return head
`

export function trace({ l1 = [], l2 = [] } = {}) {
  if (!l1.length || !l2.length) return only([], 'Both lists need at least one node.')
  if (l1.length > 5 || l2.length > 5) return only([], 'Each list has at most 5 nodes.')
  if ([...l1, ...l2].some((v) => v < 0 || v > 9)) return only([], 'Each node must be a single digit from 0 to 9.')
  const { steps, snap } = makeRecorder([])
  const A = l1.map(String), B = l2.map(String)
  const res = []
  const s1 = [], s2 = []
  let p1 = 0, p2 = 0, carry = 0
  let d1 = 0, d2 = 0 // 已弹出个数
  const st = (a) => '[' + a.join(',') + ']'
  const frame = (m1 = {}, m2 = {}, ptrs = {}) => {
    const mr = {}
    res.forEach((_, i) => { mr[i] = 'add' })
    return {
      lists: [
        { label: 'l1', nodes: A, marks: m1, pointers: ptrs.l1 === undefined ? [] : [{ name: 'l1', index: ptrs.l1 }] },
        { label: 'l2', nodes: B, marks: m2, pointers: ptrs.l2 === undefined ? [] : [{ name: 'l2', index: ptrs.l2 }] },
        { label: 'sum', nodes: [...res], marks: mr, pointers: res.length ? [{ name: 'head', index: 0 }] : [] },
      ],
    }
  }
  const S = (o) => snap({ cells: [], ...o })
  const V = () => [{ name: 'stack1', value: st(s1) }, { name: 'stack2', value: st(s2) }, { name: 'carry', value: carry }]
  S({ ...frame(), vars: V(), line: 3, speaker: 'K', say: 'The highest digit is at the head, but addition starts from the ones (the tail). A list cannot go back, so use stacks: push each number\'s digits and they pop from the ones place.' })
  for (; p1 < A.length; p1++) {
    s1.push(l1[p1])
    const m = {}; for (let i = 0; i <= p1; i++) m[i] = i === p1 ? 'probe' : 'add'
    S({ ...frame(m, {}, { l1: p1 }), vars: V(), line: [4, 5, 6], speaker: 'K', say: `Push ${l1[p1]} of l1 onto stack1.` })
  }
  for (; p2 < B.length; p2++) {
    s2.push(l2[p2])
    const m = {}; for (let i = 0; i <= p2; i++) m[i] = i === p2 ? 'probe' : 'add'
    S({ ...frame({}, m, { l2: p2 }), vars: V(), line: [7, 8, 9], speaker: 'K', say: `Push ${l2[p2]} of l2 onto stack2.` })
  }
  while (s1.length || s2.length || carry) {
    const v1 = s1.length ? s1.pop() : 0
    const v2 = s2.length ? s2.pop() : 0
    const hadA = d1 < A.length && v1 !== undefined
    const m1 = {}, m2 = {}
    const i1 = A.length - 1 - d1, i2 = B.length - 1 - d2
    if (i1 >= 0) m1[i1] = 'probe'
    if (i2 >= 0) m2[i2] = 'probe'
    const popped1 = i1 >= 0, popped2 = i2 >= 0
    if (popped1) d1++
    if (popped2) d2++
    const old = carry
    const total = v1 + v2 + old
    carry = Math.floor(total / 10)
    const d = total % 10
    res.unshift(String(d))
    S({ ...frame(m1, m2, { l1: popped1 ? i1 : undefined, l2: popped2 ? i2 : undefined }), vars: V(), line: [12, 13, 14, 15, 16, 17, 18, 19, 20], speaker: 'K', mood: total >= 10 ? 'surprised' : 'calm', say: `Pop one from each stack: ${popped1 ? v1 : 'empty, count 0'} + ${popped2 ? v2 : 'empty, count 0'} + carry ${old} = ${total}. Write ${d}, carry ${carry}. Head insertion: the new node goes at the front of the result.` })
  }
  S({ ...frame(), vars: V(), line: 21, speaker: 'K', mood: 'happy', say: `Both stacks are empty and the carry is 0. head is the head of the result. Answer = [${res.join(',')}].` })
  return steps
}
