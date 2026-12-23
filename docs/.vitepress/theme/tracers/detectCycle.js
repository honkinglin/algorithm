// Leetcode 142 · 环形链表 II
// 故事：跑道上相遇之后，一个人回起点，两人同速走，再碰面的地方就是环的入口。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def detectCycle(self, head: Optional[ListNode]) -> Optional[ListNode]:
        slow = fast = head
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next
            if slow is fast:
                slow = head
                while slow is not fast:
                    slow = slow.next
                    fast = fast.next
                return slow
        return None
`

export function trace({ head = [], pos = -1 } = {}) {
  const n = head.length
  if (n > 8) return only([], T('最多 8 个节点。', 'At most 8 nodes.'))
  if (n && (pos < -1 || pos >= n)) return only([], T('pos 要是 -1（无环）或节点下标。', 'pos must be -1 (no cycle) or a node index.'))
  const { steps, snap } = makeRecorder([])
  const nodes = head.map(String)
  const next = nodes.map((_, i) => (i + 1 < n ? i + 1 : n && pos >= 0 ? pos : null))
  const nx = (i) => (i === null ? null : next[i])
  let slow = n ? 0 : null
  let fast = n ? 0 : null
  const S = (o, marks = {}) => snap({ cells: [], vars: [], list: { nodes, next: [...next], marks, pointers: [{ name: 'slow', index: slow ?? n }, { name: 'fast', index: fast ?? n }] }, ...o })
  const where = (i) => (i === null ? T('末尾（None）', 'the end (None)') : nodes[i])
  S({ line: 3, speaker: 'K', say: T('第一阶段和判断有没有环一样：slow 走 1 步，fast 走 2 步。', 'Phase one is plain cycle detection: slow moves 1 step, fast moves 2.') })
  while (fast !== null && nx(fast) !== null) {
    slow = nx(slow)
    fast = nx(nx(fast))
    S({ line: [4, 5, 6, 7], speaker: 'K', say: T(`slow 走到 ${where(slow)}，fast 走到 ${where(fast)}。`, `slow is at ${where(slow)}, fast is at ${where(fast)}.`) })
    if (slow !== null && slow === fast) {
      S({ line: 8, speaker: 'K', mood: 'surprised', say: T('相遇了！让 slow 回到头节点，fast 留在原地。', 'They met! Send slow back to the head and leave fast where it is.') }, { [fast]: 'warn' })
      slow = 0
      S({ line: [8, 9], speaker: 'K', say: T('接下来两人都一次走 1 步。', 'From now on both move 1 step at a time.') })
      while (slow !== fast) {
        slow = nx(slow)
        fast = nx(fast)
        S({ line: [9, 10, 11], speaker: 'K', say: T(`slow 到 ${where(slow)}，fast 到 ${where(fast)}。`, `slow at ${where(slow)}, fast at ${where(fast)}.`) })
      }
      S({ line: 12, speaker: 'K', mood: 'happy', say: T(`再次相遇的节点就是入口。答案 = ${nodes[slow]}。`, `Where they meet again is the entrance. Answer = ${nodes[slow]}.`) }, { [slow]: 'add' })
      return steps
    }
  }
  S({ line: [4, 13], speaker: 'K', say: T('fast 走到了尽头，没有环，也就没有入口。答案 = null。', 'fast reached the end: no cycle, so no entrance. Answer = null.') })
  return steps
}
