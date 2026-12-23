// Leetcode 141 · 环形链表
// 故事：两个人在跑道上跑，一个每次一步、一个每次两步。有环就一定会被套圈追上。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def hasCycle(self, head: Optional[ListNode]) -> bool:
        slow = fast = head
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next
            if slow is fast:
                return True
        return False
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
  const S = (o, met = false) =>
    snap({
      cells: [], vars: [],
      list: { nodes, next: [...next], marks: met ? { [slow]: 'add' } : {}, pointers: [{ name: 'slow', index: slow ?? n }, { name: 'fast', index: fast ?? n }] },
      ...o,
    })
  S({ line: 3, speaker: 'K', say: T('slow 和 fast 都从头出发。slow 每次走 1 步，fast 每次走 2 步。', 'slow and fast both start at the head. slow moves 1 step at a time, fast moves 2.') })
  while (fast !== null && nx(fast) !== null) {
    slow = nx(slow)
    fast = nx(nx(fast))
    const met = slow === fast && slow !== null
    const where = (i) => (i === null ? T('末尾（None）', 'the end (None)') : nodes[i])
    S({ line: met ? [5, 6, 7, 8] : [4, 5, 6, 7], speaker: 'K', mood: met ? 'happy' : 'calm', say: T(`slow 走到 ${where(slow)}，fast 走到 ${where(fast)}。` + (met ? '两人踩在同一个节点上：fast 绕了一圈追上了 slow，有环！' : ''), `slow is at ${where(slow)}, fast is at ${where(fast)}.` + (met ? ' Both stand on the same node: fast has lapped slow, so there is a cycle!' : '')) }, met)
    if (met) {
      S({ line: 8, speaker: 'K', mood: 'happy', say: T('比较的是「同一个节点」，不是值相等。答案 = true。', 'We compare for the same node, not equal values. Answer = true.') }, true)
      return steps
    }
  }
  S({ line: [4, 9], speaker: 'K', say: T('fast 走到了尽头。有环的链表没有尽头，所以没有环。答案 = false。', 'fast reached the end. A list with a cycle has no end, so there is no cycle. Answer = false.') })
  return steps
}
