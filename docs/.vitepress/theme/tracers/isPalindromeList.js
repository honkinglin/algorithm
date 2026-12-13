// Leetcode 234 · 回文链表（栈方案）
// 故事：快慢指针找中点，慢指针走过的前半段值压进盘子堆，再一边走后半段一边从栈顶取出来对比。
import { makeRecorder, only } from './_kit.js'
import { chain, ptr, view, checkVals, at, nm } from './_list.js'

export const code = `class Solution:
    def isPalindrome(self, head: Optional[ListNode]) -> bool:
        stack = []
        slow, fast = head, head
        while fast and fast.next:
            stack.append(slow.val)
            slow = slow.next
            fast = fast.next.next
        if fast:
            slow = slow.next
        while slow:
            if stack.pop() != slow.val:
                return False
            slow = slow.next
        return True
`

export function trace({ head = [] } = {}) {
  if (!head.length) return only([], '请输入至少一个节点。')
  const bad = checkVals(head)
  if (bad) return only([], bad)
  const nodes = head.map(String)
  const n = nodes.length
  const nx = chain(n)
  const { steps, snap } = makeRecorder([])
  const st = []
  const S = (o, topKind) => snap({ cells: [], ...o, stack: { items: [...st], marks: st.length && topKind ? { [st.length - 1]: topKind } : {}, label: '前半段' } })
  let slow = 0
  let fast = 0
  const P = () => [ptr('slow', at(slow, n)), ptr('fast', at(fast, n))]
  const V = () => [{ name: 'slow', value: nm(nodes, slow) }, { name: 'fast', value: nm(nodes, fast) }]
  const pushed = {}
  const M = (extra = {}) => ({ ...pushed, ...extra })
  S({ ...view(nodes, nx, { pointers: P() }), vars: V(), line: [3, 4], speaker: 'K', say: '回文就是正着读倒着读一样。链表不能回头，所以边找中点边把前半段的值存进栈：之后栈顶就是「倒着读」的顺序。slow、fast 都从头出发。' })
  while (fast !== null && nx[fast] !== null) {
    st.push(nodes[slow])
    pushed[slow] = 'add'
    S({ ...view(nodes, nx, { marks: M({ [slow]: 'probe' }), pointers: P() }), vars: V(), line: [5, 6], speaker: 'K', say: `把 slow 指着的 ${nodes[slow]} 压进栈。` }, 'add')
    slow = nx[slow]
    fast = nx[nx[fast]]
    S({ ...view(nodes, nx, { marks: M(), pointers: P() }), vars: V(), line: [7, 8], speaker: 'K', say: `slow 走 1 步到 ${nm(nodes, slow)}，fast 走 2 步到 ${nm(nodes, fast)}。` })
  }
  if (fast !== null) {
    slow = nx[slow]
    S({ ...view(nodes, nx, { marks: M(), pointers: P() }), vars: V(), line: [9, 10], speaker: 'K', mood: 'surprised', say: `fast 停在最后一个节点（没走到 None），说明长度是奇数：中间那个人不用比，slow 再多走一步，来到 ${nm(nodes, slow)}。` })
  }
  while (slow !== null) {
    const top = st.pop()
    const ok = top === nodes[slow]
    if (!ok) {
      st.push(top)
      S({ ...view(nodes, nx, { marks: M({ [slow]: 'conflict' }), pointers: P() }), vars: V(), line: [11, 12, 13], speaker: 'K', mood: 'surprised', say: `栈顶弹出 ${top}，和 slow 的 ${nodes[slow]} 不一样！不是回文。答案 = false。` }, 'conflict')
      return steps
    }
    S({ ...view(nodes, nx, { marks: M({ [slow]: 'add' }), pointers: P() }), vars: V(), line: [11, 12], speaker: 'K', say: `栈顶弹出 ${top}，和 slow 的 ${nodes[slow]} 一样。` })
    slow = nx[slow]
    S({ ...view(nodes, nx, { marks: M(), pointers: P() }), vars: V(), line: 14, speaker: 'K', say: `slow 前进到 ${nm(nodes, slow)}。` })
  }
  S({ ...view(nodes, nx, { marks: M(), pointers: P() }), vars: V(), line: 15, speaker: 'K', mood: 'happy', say: '后半段全部对上了，栈也刚好空了。答案 = true。' })
  return steps
}
