// Leetcode 61 · 旋转链表
// 故事：把队伍首尾拉成一个圈，再在合适的地方剪开。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def rotateRight(self, head: Optional[ListNode], k: int) -> Optional[ListNode]:
        if not head:
            return head
        tail, n = head, 1
        while tail.next:
            tail = tail.next
            n += 1
        tail.next = head
        for _ in range(n - k % n):
            tail = tail.next
        head = tail.next
        tail.next = None
        return head
`

export function trace({ head = [], k = 0 } = {}) {
  if (head.length > 8 || k < 0) return only([], T('链表最多 8 个节点，k 不能为负。', 'At most 8 nodes, and k must be non-negative.'))
  const { steps, snap } = makeRecorder([])
  const n = head.length
  const nodes = head.map(String)
  const next = nodes.map((_, i) => (i + 1 < n ? i + 1 : null))
  let tail = 0
  const S = (o, marks = {}, hot = []) => snap({ cells: [], vars: [{ name: 'n', value: n }], list: { nodes, next: [...next], marks, hot, pointers: n ? [{ name: 'tail', index: tail }] : [] }, ...o })
  if (!n) {
    S({ line: [3, 4], speaker: 'K', say: T('空链表没什么可转的。答案 = []。', 'An empty list has nothing to rotate. Answer = [].') })
    return steps
  }
  S({ line: 5, speaker: 'K', say: T('先走到队尾，顺便数一数有几个节点。', 'Walk to the tail first, counting the nodes on the way.') })
  while (next[tail] !== null) tail = next[tail]
  S({ line: [6, 7, 8], speaker: 'K', say: T(`队尾是 ${nodes[tail]}，一共 ${n} 个节点。`, `The tail is ${nodes[tail]}, with ${n} nodes in total.`) })
  next[tail] = 0
  S({ line: 9, speaker: 'K', mood: 'surprised', say: T('让队尾指向队头，连成一个圈。', 'Point the tail at the head to close the ring.') }, {}, [tail])
  const walk = n - (k % n)
  S({ line: 10, speaker: 'K', say: T(`右移 ${k} 位等于右移 ${k % n} 位。新队尾在从旧队尾往前走 ${walk} 步的地方。`, `Rotating by ${k} equals rotating by ${k % n}. The new tail is ${walk} steps past the old one.`) })
  for (let i = 0; i < walk; i++) {
    tail = next[tail]
    S({ line: [10, 11], speaker: 'K', say: T(`走第 ${i + 1} 步，到 ${nodes[tail]}。`, `Step ${i + 1}: now at ${nodes[tail]}.`) })
  }
  const start = next[tail]
  S({ line: 12, speaker: 'K', say: T(`它后面的 ${nodes[start]} 就是新队头。`, `The node after it, ${nodes[start]}, is the new head.`) }, { [start]: 'add' })
  next[tail] = null
  const out = []
  for (let i = start; i !== null; i = next[i]) out.push(nodes[i])
  S({ line: [13, 14], speaker: 'K', mood: 'happy', say: T(`在这里剪开圈。答案 = [${out.join(',')}]。`, `Cut the ring here. Answer = [${out.join(',')}].`) }, { [start]: 'add' }, [tail])
  return steps
}
