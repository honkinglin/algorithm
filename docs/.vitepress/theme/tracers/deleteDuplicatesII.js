// Leetcode 82 · 删除排序链表中的重复元素 II
// 故事：号码重复的人整组离队，一个都不留。prev 站在最后一个确认留下的人身上。
import { makeRecorder, only } from './_kit.js'
import { chain, ptr, view, checkVals, walk, at, nm } from './_list.js'

export const code = `class Solution:
    def deleteDuplicates(self, head: Optional[ListNode]) -> Optional[ListNode]:
        dummy = ListNode(next=head)
        prev = dummy
        curr = head
        while curr and curr.next:
            if curr.val == curr.next.val:
                dup_val = curr.val
                while curr and curr.val == dup_val:
                    curr = curr.next
                prev.next = curr
            else:
                prev = curr
                curr = curr.next
        return dummy.next
`

export function trace({ head = [] } = {}) {
  const bad = checkVals(head) || (head.some((v, i) => i && v < head[i - 1]) ? '链表要从小到大排好序（可以有重复）。' : null)
  if (bad) return only([], bad)
  const nodes = ['D', ...head.map(String)]
  const n = nodes.length
  const nx = chain(n)
  const { steps, snap } = makeRecorder([])
  const S = (o) => snap({ cells: [], ...o })
  const gone = new Set()
  const marks = (extra = {}) => { const m = { 0: 'ext' }; gone.forEach((i) => { m[i] = 'drop' }); return { ...m, ...extra } }
  const V = (p, c) => [{ name: 'prev', value: nodes[p] }, { name: 'curr', value: nm(nodes, c) }]
  const P = (p, c) => [ptr('prev', p), ptr('curr', at(c, n))]
  let prev = 0
  let curr = n > 1 ? 1 : null
  S({ ...view(nodes, nx, { marks: marks(), pointers: P(0, curr) }), vars: V(0, curr), line: [3, 4, 5], speaker: 'K', say: '重复的号码要「整组」删掉，一个不留，所以头节点也可能被删：先放一个哨兵 D。prev 站在 D（最后一个确认留下的人），curr 站在第一个人。' })
  while (curr !== null && nx[curr] !== null) {
    if (nodes[curr] === nodes[nx[curr]]) {
      const dup = nodes[curr]
      S({ ...view(nodes, nx, { marks: marks({ [curr]: 'conflict', [nx[curr]]: 'conflict' }), pointers: P(prev, curr) }), vars: V(prev, curr), line: [7, 8], speaker: 'K', mood: 'surprised', say: `${nodes[curr]} 和后面的 ${nodes[nx[curr]]} 一样：这个号码重复了，要整组删掉。先记住号码 dup_val = ${dup}。` })
      while (curr !== null && nodes[curr] === dup) {
        gone.add(curr)
        curr = nx[curr]
        S({ ...view(nodes, nx, { marks: marks(), pointers: P(prev, curr) }), vars: V(prev, curr), line: [9, 10], speaker: 'K', say: `curr 跳过一个 ${dup}${curr !== null && nodes[curr] === dup ? '，下一个还是' : '，下一个不是了'}。` })
      }
      nx[prev] = curr
      S({ ...view(nodes, nx, { marks: marks(), pointers: P(prev, curr), hot: [prev] }), vars: V(prev, curr), line: 11, speaker: 'K', mood: 'happy', say: `这一整组 ${dup} 都跳过了：prev.next = curr，prev 直接拉住第一个不重复的人。prev 不动。` })
    } else {
      S({ ...view(nodes, nx, { marks: marks({ [curr]: 'add' }), pointers: P(prev, curr) }), vars: V(prev, curr), line: [7, 12, 13, 14], speaker: 'K', say: `${nodes[curr]} 和后面的 ${nodes[nx[curr]]} 不一样，${nodes[curr]} 确认留下。prev 和 curr 一起前进。` })
      prev = curr
      curr = nx[curr]
    }
  }
  S({ ...view(nodes, nx, { marks: marks(), pointers: P(prev, curr) }), vars: V(prev, curr), line: 15, speaker: 'K', mood: 'happy', say: `curr 走到头了（或只剩最后一个，它不可能重复）。返回 dummy.next。答案 = [${walk(nodes, nx, 0).slice(1).join(',')}]。` })
  return steps
}
