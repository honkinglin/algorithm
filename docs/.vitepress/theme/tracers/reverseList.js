// Leetcode 206 · 反转链表
// 故事：一队小朋友手拉手（每人拉着后面一个）。一个个让他们转身，改成拉着前面的人。
import { makeRecorder, only } from './_kit.js'
import { chain, ptr, view, checkVals, walk } from './_list.js'

export const code = `class Solution:
    def reverseList(self, head: Optional[ListNode]) -> Optional[ListNode]:
        if not head or not head.next:
            return head
        prev = None
        curr = head
        while curr:
            nxt = curr.next
            curr.next = prev
            prev = curr
            curr = nxt
        return prev
`

export function trace({ head = [] } = {}) {
  const nodes = head.map(String)
  const bad = checkVals(head)
  if (bad) return only([], bad)
  const n = nodes.length
  const nx = chain(n)
  const { steps, snap } = makeRecorder([])
  const S = (o) => snap({ cells: [], ...o })
  const V = (prev, curr, nxt) => [{ name: 'prev', value: prev === null ? 'None' : nodes[prev] }, { name: 'curr', value: curr === null ? 'None' : nodes[curr] }, ...(nxt === undefined ? [] : [{ name: 'nxt', value: nxt === null ? 'None' : nodes[nxt] }])]
  if (n <= 1) {
    S({ ...view(nodes, nx), vars: [], line: n ? [3, 4] : [3, 4], speaker: 'K', mood: 'happy', say: n ? '只有一个节点，不用反转，直接返回。答案 = [' + nodes.join(',') + ']。' : '空链表，什么也不用做。答案 = []。' })
    return steps
  }
  const rev = new Set()
  let prev = null
  let curr = 0
  const marks = (c) => { const m = {}; rev.forEach((i) => { m[i] = 'add' }); if (c !== null) m[c] = 'probe'; return m }
  S({ ...view(nodes, nx, { marks: marks(0), pointers: [ptr('curr', 0)] }), vars: V(null, 0), line: [5, 6], speaker: 'K', say: `${n} 个小朋友手拉手排成一队，每人拉着后面一个。prev 还是 None（后面要用它当「前一个人」），curr 站在第一个人 ${nodes[0]} 身上。` })
  while (curr !== null) {
    const nxt = nx[curr]
    S({ ...view(nodes, nx, { marks: marks(curr), pointers: [ptr('prev', prev), ptr('curr', curr), ptr('nxt', nxt)] }), vars: V(prev, curr, nxt), line: [7, 8], speaker: 'K', say: `先记住 curr 后面的人：nxt = ${nxt === null ? 'None' : nodes[nxt]}。等会儿 curr.next 要改掉，不记住就找不到后面的人了。` })
    nx[curr] = prev
    S({ ...view(nodes, nx, { marks: marks(curr), pointers: [ptr('prev', prev), ptr('curr', curr), ptr('nxt', nxt)], hot: [curr] }), vars: V(prev, curr, nxt), line: 9, speaker: 'K', mood: 'surprised', say: `让 ${nodes[curr]} 转身：curr.next 改成指向前一个人 prev（${prev === null ? 'None' : nodes[prev]}）。箭头掉头了！` })
    rev.add(curr)
    prev = curr
    curr = nxt
    S({ ...view(nodes, nx, { marks: marks(curr), pointers: [ptr('prev', prev), ptr('curr', curr)] }), vars: V(prev, curr), line: [10, 11], speaker: 'K', say: `两个指针一起前进：prev = ${nodes[prev]}，curr = ${curr === null ? 'None' : nodes[curr]}。` })
  }
  const all = {}
  for (let i = 0; i < n; i++) all[i] = 'add'
  S({ ...view(nodes, nx, { marks: all, pointers: [ptr('prev', prev)] }), vars: V(prev, null), line: 12, speaker: 'K', mood: 'happy', say: `curr 走到了 None，所有人都转过身了。prev 站在最后一个人，也就是新队伍的第一个人。答案 = [${walk(nodes, nx, prev).join(',')}]。` })
  return steps
}
