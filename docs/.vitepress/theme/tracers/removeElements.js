// Leetcode 203 · 移除链表元素
// 故事：站队，哨兵 D 站在队伍最前面。prev 跟在 curr 后面一步，遇到要移除的人，prev 直接拉住 curr 后面的人。
import { makeRecorder, only } from './_kit.js'
import { chain, ptr, view, checkVals, walk } from './_list.js'

export const code = `class Solution:
    def removeElements(self, head: Optional[ListNode], val: int) -> Optional[ListNode]:
        dummy = ListNode(next=head)
        prev = dummy
        curr = head
        while curr:
            if curr.val == val:
                prev.next = curr.next
            else:
                prev = curr
            curr = curr.next
        return dummy.next
`

export function trace({ head = [], val = 0 } = {}) {
  const bad = checkVals(head)
  if (bad) return only([], bad)
  const nodes = ['D', ...head.map(String)] // 0 号是哨兵
  const n = nodes.length
  const nx = chain(n)
  const { steps, snap } = makeRecorder([])
  const S = (o) => snap({ cells: [], ...o })
  const gone = new Set()
  const marks = (extra = {}) => { const m = { 0: 'ext' }; gone.forEach((i) => { m[i] = 'drop' }); return { ...m, ...extra } }
  const V = (p, c) => [{ name: 'val', value: val }, { name: 'prev', value: nodes[p] }, { name: 'curr', value: c === null ? 'None' : nodes[c] }]
  const out = () => walk(nodes, nx, 0).slice(1)
  let prev = 0
  let curr = n > 1 ? 1 : null
  S({ ...view(nodes, nx, { marks: marks(), pointers: [ptr('prev', 0), ptr('curr', curr)] }), vars: V(0, curr), line: [3, 4, 5], speaker: 'K', say: `先在队伍最前面加一个哨兵 D（dummy）。这样即使第一个人就要被移除，也有 prev 可以拉手。prev 站在 D，curr 站在第一个人。要移除的值是 ${val}。` })
  while (curr !== null) {
    if (nodes[curr] === String(val)) {
      nx[prev] = nx[curr]
      gone.add(curr)
      S({ ...view(nodes, nx, { marks: marks({ [curr]: 'drop' }), pointers: [ptr('prev', prev), ptr('curr', curr)], hot: [prev] }), vars: V(prev, curr), line: [6, 7, 8, 10], speaker: 'K', mood: 'surprised', say: `curr 的值 ${nodes[curr]} 正是要移除的：prev.next 直接指向 curr.next，把它跳过去。prev 不动。curr 接着前进。` })
    } else {
      S({ ...view(nodes, nx, { marks: marks({ [curr]: 'probe' }), pointers: [ptr('prev', curr), ptr('curr', curr)] }), vars: V(curr, curr), line: [6, 7, 9, 10], speaker: 'K', say: `${nodes[curr]} 不是要移除的值，保留。prev 跟上来，也站到 ${nodes[curr]} 上；curr 接着前进。` })
      prev = curr
    }
    curr = nx[curr]
  }
  S({ ...view(nodes, nx, { marks: marks(), pointers: [ptr('prev', prev)] }), vars: V(prev, null), line: 11, speaker: 'K', mood: 'happy', say: `curr 走到 None，检查完了。返回 dummy.next，也就是哨兵后面的第一个人。答案 = [${out().join(',')}]。` })
  return steps
}
