// Leetcode 19 · 删除链表的倒数第 N 个结点
// 故事：两个人拉开固定的距离一起走，前面的走到头，后面的正好停在要删的节点前面。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def removeNthFromEnd(self, head: Optional[ListNode], n: int) -> Optional[ListNode]:
        dummy = ListNode(0, head)
        slow = fast = dummy
        for _ in range(n):
            fast = fast.next
        while fast.next:
            slow = slow.next
            fast = fast.next
        slow.next = slow.next.next
        return dummy.next
`

export function trace({ head = [], n = 0 } = {}) {
  const len = head.length
  if (!len || len > 8) return only([], T('链表要有 1 到 8 个节点。', 'The list needs 1 to 8 nodes.'))
  if (n < 1 || n > len) return only([], T(`n 要在 1 到 ${len} 之间。`, `n must be between 1 and ${len}.`))
  const { steps, snap } = makeRecorder([])
  const nodes = ['D', ...head.map(String)]
  const next = nodes.map((_, i) => (i + 1 < nodes.length ? i + 1 : null))
  let slow = 0
  let fast = 0
  const name = (i) => (i === 0 ? T('哨兵 D', 'the sentinel D') : nodes[i])
  const S = (o, marks = {}, hot = []) => snap({ cells: [], vars: [{ name: 'n', value: n }], list: { nodes, next: [...next], marks: { 0: 'ext', ...marks }, hot, pointers: [{ name: 'slow', index: slow }, { name: 'fast', index: fast }] }, ...o })
  S({ line: [3, 4], speaker: 'K', say: T('在头前面放一个哨兵 D，这样删头节点也不用特殊处理。slow 和 fast 都从 D 出发。', 'Put a sentinel D before the head so that deleting the head needs no special case. slow and fast both start at D.') })
  for (let k = 1; k <= n; k++) {
    fast++
    S({ line: [5, 6], speaker: 'K', say: T(`fast 先走第 ${k} 步，到 ${name(fast)}。` + (k === n ? `现在两人相距 ${n} 步。` : ''), `fast takes step ${k} alone, to ${name(fast)}.` + (k === n ? ` The two are now ${n} step${n > 1 ? 's' : ''} apart.` : '')) })
  }
  while (next[fast] !== null) {
    slow++
    fast++
    S({ line: [7, 8, 9], speaker: 'K', say: T(`两人一起走一步：slow 到 ${name(slow)}，fast 到 ${name(fast)}。`, `Both take a step: slow to ${name(slow)}, fast to ${name(fast)}.`) })
  }
  const del = slow + 1
  S({ line: 7, speaker: 'K', mood: 'surprised', say: T(`fast 到了最后一个节点。slow 离它 ${n} 步，所以 slow 的下一个 ${nodes[del]} 就是倒数第 ${n} 个。`, `fast is on the last node. slow is ${n} step${n > 1 ? 's' : ''} behind, so the node after slow, ${nodes[del]}, is number ${n} from the end.`) }, { [del]: 'conflict' })
  next[slow] = next[del]
  S({ line: 10, speaker: 'K', mood: 'happy', say: T(`让 ${name(slow)} 的箭头跳过 ${nodes[del]}。`, `Make the arrow of ${name(slow)} skip over ${nodes[del]}.`) }, { [del]: 'drop' }, [slow])
  const out = head.filter((_, i) => i + 1 !== del)
  S({ line: 11, speaker: 'K', mood: 'happy', say: T(`返回哨兵后面的链表。答案 = [${out.join(',')}]。`, `Return the list after the sentinel. Answer = [${out.join(',')}].`) }, { [del]: 'drop' })
  return steps
}
