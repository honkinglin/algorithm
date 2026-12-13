// Leetcode 2095 · 删除链表的中间节点
// 故事：快慢指针赛跑。快的每次走 2 步，慢的走 1 步，快的到终点时慢的正好在中间前面一格，把中间那个跳过去。
import { makeRecorder, only } from './_kit.js'
import { chain, ptr, view, checkVals, walk } from './_list.js'

export const code = `class Solution:
    def deleteMiddle(self, head: Optional[ListNode]) -> Optional[ListNode]:
        dummy = ListNode(next=head)
        slow, fast = dummy, head
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next
        slow.next = slow.next.next
        return dummy.next
`

export function trace({ head = [] } = {}) {
  if (!head.length) return only([], '请输入至少一个节点。')
  const bad = checkVals(head)
  if (bad) return only([], bad)
  const nodes = ['D', ...head.map(String)]
  const n = nodes.length
  const nx = chain(n)
  const { steps, snap } = makeRecorder([])
  const S = (o) => snap({ cells: [], ...o })
  const gone = new Set()
  const marks = (extra = {}) => { const m = { 0: 'ext' }; gone.forEach((i) => { m[i] = 'drop' }); return { ...m, ...extra } }
  const at = (i) => (i === null ? n : i) // 指针指到 null 时画在末尾的 null 上
  const nm = (i) => (i === null ? 'None' : nodes[i])
  const V = (s, f) => [{ name: 'slow', value: nm(s) }, { name: 'fast', value: nm(f) }]
  let slow = 0
  let fast = 1
  S({ ...view(nodes, nx, { marks: marks(), pointers: [ptr('slow', 0), ptr('fast', 1)] }), vars: V(0, 1), line: [3, 4], speaker: 'K', say: '加一个哨兵 D。slow 站在哨兵上，fast 站在第一个节点上。这样 fast 到终点时，slow 正好停在「中间节点的前一个」。' })
  while (fast !== null && nx[fast] !== null) {
    slow = nx[slow]
    fast = nx[nx[fast]]
    S({ ...view(nodes, nx, { marks: marks(), pointers: [ptr('slow', at(slow)), ptr('fast', at(fast))] }), vars: V(slow, fast), line: [5, 6, 7], speaker: 'K', say: `slow 走 1 步到 ${nm(slow)}，fast 走 2 步到 ${nm(fast)}。` })
  }
  const mid = nx[slow]
  nx[slow] = nx[mid]
  gone.add(mid)
  S({ ...view(nodes, nx, { marks: marks({ [slow]: 'probe' }), pointers: [ptr('slow', at(slow)), ptr('fast', at(fast))], hot: [slow] }), vars: V(slow, fast), line: 8, speaker: 'K', mood: 'surprised', say: `fast 已经走到头了（fast.next 是 None 或 fast 本身是 None）。slow 后面的 ${nodes[mid]} 就是中间节点：slow.next = slow.next.next，把它跳过去。` })
  const res = walk(nodes, nx, 0).slice(1)
  S({ ...view(nodes, nx, { marks: marks(), pointers: [] }), vars: V(slow, fast), line: 9, speaker: 'K', mood: 'happy', say: `返回 dummy.next，哨兵后面的第一个节点。答案 = [${res.join(',')}]。` })
  return steps
}
