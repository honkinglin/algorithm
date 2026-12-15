// Leetcode 143 · 重排链表
// 故事：三步：快慢指针找中点 → 把后半段反转 → 前后两段像拉链一样交错合并。
import { makeRecorder, only } from './_kit.js'
import { chain, ptr, view, checkVals, walk, at, nm } from './_list.js'

export const code = `class Solution:
    def reorderList(self, head: Optional[ListNode]) -> None:
        slow, fast = head, head
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next
        prev, curr = None, slow
        while curr:
            nxt = curr.next
            curr.next = prev
            prev = curr
            curr = nxt
        head1, head2 = head, prev
        while head2.next:
            nxt1, nxt2 = head1.next, head2.next
            head1.next = head2
            head2.next = nxt1
            head1, head2 = nxt1, nxt2
`

export function trace({ head = [] } = {}) {
  if (!head.length) return only([], '请输入至少一个节点。')
  const bad = checkVals(head)
  if (bad) return only([], bad)
  const nodes = head.map(String)
  const n = nodes.length
  const nx = chain(n)
  const { steps, snap } = makeRecorder([])
  const S = (o) => snap({ cells: [], ...o })
  const out = () => walk(nodes, nx, 0).join(',')
  let slow = 0, fast = 0
  S({ ...view(nodes, nx, { pointers: [ptr('slow', 0), ptr('fast', 0)] }), vars: [], line: 3, speaker: 'K', say: '第一步：找中点。slow 每次 1 步，fast 每次 2 步，fast 到头时 slow 刚好在中间。' })
  while (fast !== null && nx[fast] !== null) {
    slow = nx[slow]
    fast = nx[nx[fast]]
    S({ ...view(nodes, nx, { pointers: [ptr('slow', slow), ptr('fast', at(fast, n))] }), vars: [], line: [4, 5, 6], speaker: 'K', say: `slow 走到 ${nodes[slow]}，fast 走到 ${nm(nodes, fast)}。` })
  }
  const mid = slow
  const m2 = () => { const m = {}; for (let i = mid; i < n; i++) m[i] = 'warn'; return m }
  S({ ...view(nodes, nx, { marks: m2(), pointers: [ptr('mid', mid)] }), vars: [], line: 7, speaker: 'K', mood: 'happy', say: `fast 到头了，slow 停在中点 ${nodes[mid]}。从它开始的后半段（黄色）要反转。` })
  let prev = null, curr = mid
  while (curr !== null) {
    const nxt = nx[curr]
    nx[curr] = prev
    S({ ...view(nodes, nx, { marks: m2(), pointers: [ptr('prev', prev), ptr('curr', curr), ptr('nxt', at(nxt, n))], hot: [curr] }), vars: [], line: [8, 9, 10], speaker: 'K', mood: 'surprised', say: `第二步：反转后半段（和 206 一样）。让 ${nodes[curr]} 转身，指向 ${nm(nodes, prev)}。` })
    prev = curr
    curr = nxt
  }
  S({ ...view(nodes, nx, { marks: m2(), pointers: [ptr('head1', 0), ptr('head2', prev)] }), vars: [], line: 13, speaker: 'K', mood: 'happy', say: `后半段反转完了：${nodes[prev]} 成了后半段的头，最后指到中点 ${nodes[mid]}。第三步：head1 从头开始，head2 从后半段的头开始，交错合并。` })
  let h1 = 0, h2 = prev
  while (nx[h2] !== null) {
    const n1 = nx[h1], n2 = nx[h2]
    nx[h1] = h2
    nx[h2] = n1
    S({ ...view(nodes, nx, { marks: m2(), pointers: [ptr('head1', h1), ptr('head2', h2), ptr('nxt1', n1), ptr('nxt2', n2)], hot: [h1, h2] }), vars: [], line: [14, 15, 16, 17], speaker: 'K', mood: 'surprised', say: `head1.next = head2（${nodes[h1]}→${nodes[h2]}），head2.next = nxt1（${nodes[h2]}→${nodes[n1]}）：两段穿插到一起。` })
    h1 = n1
    h2 = n2
    S({ ...view(nodes, nx, { marks: m2(), pointers: [ptr('head1', h1), ptr('head2', h2)] }), vars: [], line: 18, speaker: 'K', say: `head1 = ${nodes[h1]}，head2 = ${nodes[h2]}，继续。` })
  }
  S({ ...view(nodes, nx, { marks: m2(), pointers: [ptr('head1', h1), ptr('head2', h2)] }), vars: [], line: 14, speaker: 'K', mood: 'happy', say: `head2.next 是 None：head2 到了中点，合并完成。答案 = [${out()}]。` })
  return steps
}
