// Leetcode 876 · 链表的中间结点
// 故事：快慢两个人一起走：快的走两步，慢的走一步，快的到头时慢的正好在中间。
import { makeRecorder, only } from './_kit.js'
import { chain, ptr, view, checkVals, at } from './_list.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def middleNode(self, head: Optional[ListNode]) -> Optional[ListNode]:
        slow = fast = head
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next
        return slow
`

export function trace({ head = [] } = {}) {
  const bad = checkVals(head, 10)
  if (bad || !head.length) return only([], bad || T('链表至少要有一个节点。', 'The list needs at least one node.'))
  const nodes = head.map(String)
  const n = nodes.length
  const nx = chain(n)
  const { steps, snap } = makeRecorder([])
  let slow = 0
  let fast = 0
  const S = (o) => snap({ cells: [], ...view(nodes, nx, { marks: { [slow]: 'add' }, pointers: [ptr('slow', slow), ptr('fast', at(fast, n))] }), ...o })
  S({ line: 3, speaker: 'K', say: T('slow 和 fast 都从头出发。fast 每次走两步，slow 走一步。', 'slow and fast both start at the head. fast takes two steps, slow takes one.') })
  while (fast !== null && fast < n - 1) {
    slow++
    fast = fast + 2 <= n - 1 ? fast + 2 : null
    S({ line: [4, 5, 6], speaker: 'K', say: T(`slow 走到 ${nodes[slow]}，fast ${fast === null ? '走出了队尾' : `走到 ${nodes[fast]}`}。`, `slow moves to ${nodes[slow]}, fast ${fast === null ? 'steps past the tail' : `to ${nodes[fast]}`}.`) })
  }
  const out = head.slice(slow).join(',')
  S({ line: 7, speaker: 'K', mood: 'happy', say: T(`fast 没法再走两步了，slow 就在中间。返回从它开始的链表。答案 = [${out}]。`, `fast cannot take two more steps, so slow is in the middle. Return the list from there. Answer = [${out}].`) })
  return steps
}
