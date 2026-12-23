// Leetcode 25 · K 个一组翻转链表
// 故事：队伍按 k 人一组原地向后转，人数不够的最后一组不动。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def reverseKGroup(self, head: Optional[ListNode], k: int) -> Optional[ListNode]:
        dummy = ListNode(0, head)
        prev = dummy
        while True:
            end = prev
            for _ in range(k):
                end = end.next
                if not end:
                    return dummy.next
            start, after = prev.next, end.next
            last, cur = after, start
            while cur is not after:
                cur.next, last, cur = last, cur, cur.next
            prev.next = end
            prev = start
`

export function trace({ head = [], k = 1 } = {}) {
  if (head.length > 8 || k < 1) return only([], T('链表最多 8 个节点，k 至少是 1。', 'At most 8 nodes, and k at least 1.'))
  const { steps, snap } = makeRecorder([])
  const nodes = ['D', ...head.map(String)]
  const next = nodes.map((_, i) => (i + 1 < nodes.length ? i + 1 : null))
  let prev = 0
  const S = (o, marks = {}, hot = [], extra = []) => snap({ cells: [], vars: [{ name: 'k', value: k }], list: { nodes, next: [...next], marks: { 0: 'ext', ...marks }, hot, pointers: [{ name: 'prev', index: prev }, ...extra] }, ...o })
  const values = () => { const out = []; for (let i = next[0]; i !== null; i = next[i]) out.push(nodes[i]); return `[${out.join(',')}]` }
  S({ line: [3, 4], speaker: 'K', say: T('头前面放哨兵 D。prev 停在下一组的前面。', 'Put a sentinel D before the head. prev stands just before the next group.') })
  for (;;) {
    let end = prev
    const group = []
    for (let i = 0; i < k && end !== null; i++) {
      end = next[end]
      if (end !== null) group.push(end)
    }
    if (end === null) {
      S({ line: [9, 10], speaker: 'K', mood: 'happy', say: T(`剩下 ${group.length} 个，不够 ${k} 个，保持原样。答案 = ${values()}。`, `Only ${group.length} left, fewer than ${k}, so they stay. Answer = ${values()}.`) })
      return steps
    }
    const start = next[prev]
    const after = next[end]
    const marks = Object.fromEntries(group.map((i) => [i, 'probe']))
    S({ line: [6, 7, 8, 11], speaker: 'K', say: T(`数出一组：从 ${nodes[start]} 到 ${nodes[end]}。`, `Count off a group: from ${nodes[start]} to ${nodes[end]}.`) }, marks, [], [{ name: 'end', index: end }])
    let last = after
    for (const cur of group) {
      next[cur] = last
      last = cur
      S({ line: [13, 14], speaker: 'K', say: T(`让 ${nodes[cur]} 掉头。`, `Turn ${nodes[cur]} around.`) }, marks, [cur], [{ name: 'cur', index: cur }])
    }
    next[prev] = end
    S({ line: 15, speaker: 'K', mood: 'happy', say: T(`前面的节点改指向 ${nodes[end]}，这一组接好了。`, `Point the node in front at ${nodes[end]}: the group is reconnected.`) }, {}, [prev])
    prev = start
    S({ line: 16, speaker: 'K', say: T(`prev 挪到 ${nodes[start]}。`, `Move prev to ${nodes[start]}.`) })
  }
}
