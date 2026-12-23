// Leetcode 24 · 两两交换链表中的节点
// 故事：排队的人两两换位，前面牵着队伍的那只手也要跟着换过来。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def swapPairs(self, head: Optional[ListNode]) -> Optional[ListNode]:
        dummy = ListNode(0, head)
        prev = dummy
        while prev.next and prev.next.next:
            a, b = prev.next, prev.next.next
            a.next = b.next
            b.next = a
            prev.next = b
            prev = a
        return dummy.next
`

export function trace({ head = [] } = {}) {
  if (head.length > 8) return only([], T('链表最多 8 个节点。', 'At most 8 nodes.'))
  const { steps, snap } = makeRecorder([])
  const nodes = ['D', ...head.map(String)]
  const next = nodes.map((_, i) => (i + 1 < nodes.length ? i + 1 : null))
  let prev = 0
  const S = (a, b, o, hot = []) => snap({ cells: [], vars: [], list: { nodes, next: [...next], marks: { 0: 'ext', ...(a ? { [a]: 'probe' } : {}), ...(b ? { [b]: 'warn' } : {}) }, hot, pointers: [{ name: 'prev', index: prev }, ...(a ? [{ name: 'a', index: a }] : []), ...(b ? [{ name: 'b', index: b }] : [])] }, ...o })
  S(null, null, { line: [3, 4], speaker: 'K', say: T('在头前面放哨兵 D。prev 永远停在「下一对」的前面。', 'Put a sentinel D before the head. prev always stands just before the next pair.') })
  while (next[prev] !== null && next[next[prev]] !== null) {
    const a = next[prev]
    const b = next[a]
    S(a, b, { line: [5, 6], speaker: 'K', say: T(`这一对是 a = ${nodes[a]}、b = ${nodes[b]}。`, `The next pair is a = ${nodes[a]} and b = ${nodes[b]}.`) })
    next[a] = next[b]
    S(a, b, { line: 7, speaker: 'K', say: T(`先让 ${nodes[a]} 接住 b 后面的部分。`, `First let ${nodes[a]} take over whatever followed b.`) }, [a])
    next[b] = a
    S(a, b, { line: 8, speaker: 'K', say: T(`再让 ${nodes[b]} 指向 ${nodes[a]}。`, `Then point ${nodes[b]} at ${nodes[a]}.`) }, [b])
    next[prev] = b
    S(a, b, { line: 9, speaker: 'K', mood: 'happy', say: T(`最后让前面的节点指向 ${nodes[b]}，这一对换好了。`, `Finally point the node in front at ${nodes[b]}: this pair is swapped.`) }, [prev])
    prev = a
    S(null, null, { line: 10, speaker: 'K', say: T(`prev 挪到 ${nodes[a]}，准备处理下一对。`, `Move prev to ${nodes[a]}, ready for the next pair.`) })
  }
  const out = []
  for (let i = next[0]; i !== null; i = next[i]) out.push(nodes[i])
  S(null, null, { line: 11, speaker: 'K', mood: 'happy', say: T(`剩下不足两个节点，结束。答案 = [${out.join(',')}]。`, `Fewer than two nodes remain, so we are done. Answer = [${out.join(',')}].`) })
  return steps
}
