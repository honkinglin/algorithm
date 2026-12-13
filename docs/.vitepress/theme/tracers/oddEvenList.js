// Leetcode 328 · 奇偶链表
// 故事：队伍里奇数位的人和偶数位的人各拉成一队，最后奇数队接在偶数队前面。
import { makeRecorder, only } from './_kit.js'
import { chain, ptr, view, checkVals, walk, at, nm } from './_list.js'

export const code = `class Solution:
    def oddEvenList(self, head: Optional[ListNode]) -> Optional[ListNode]:
        if not head:
            return head
        odd = head
        even_head = head.next
        even = even_head
        while even and even.next:
            odd.next = even.next
            odd = odd.next
            even.next = odd.next
            even = even.next
        odd.next = even_head
        return head
`

export function trace({ head = [] } = {}) {
  const bad = checkVals(head)
  if (bad) return only([], bad)
  const nodes = head.map(String)
  const n = nodes.length
  const nx = chain(n)
  const { steps, snap } = makeRecorder([])
  const S = (o) => snap({ cells: [], ...o })
  if (!n) { S({ ...view(nodes, nx), vars: [], line: [3, 4], speaker: 'K', say: '空链表，直接返回。答案 = []。' }); return steps }
  const marks = () => { const m = {}; nodes.forEach((_, i) => { m[i] = i % 2 === 0 ? 'add' : 'warn' }); return m }
  const eh = n > 1 ? 1 : null
  let odd = 0
  let even = eh
  const P = () => [ptr('odd', odd), ptr('even', at(even, n)), ptr('even_head', at(eh, n))]
  const V = () => [{ name: 'odd', value: nodes[odd] }, { name: 'even', value: nm(nodes, even) }]
  S({ ...view(nodes, nx, { marks: marks(), pointers: P() }), vars: V(), line: [5, 6, 7], speaker: 'K', say: '绿色是第 1、3、5… 个人（奇数位），黄色是第 2、4、6… 个人（偶数位）。odd 站在第一个人，even 站在第二个人，even_head 记住偶数队的队头，最后接线要用。' })
  while (even !== null && nx[even] !== null) {
    nx[odd] = nx[even]
    S({ ...view(nodes, nx, { marks: marks(), pointers: P(), hot: [odd] }), vars: V(), line: 9, speaker: 'K', mood: 'surprised', say: `odd.next = even.next：${nodes[odd]} 越过 ${nodes[even]}，直接拉住下一个奇数位的人 ${nodes[nx[odd]]}。` })
    odd = nx[odd]
    nx[even] = nx[odd]
    even = nx[even]
    S({ ...view(nodes, nx, { marks: marks(), pointers: P(), hot: [odd] }), vars: V(), line: [10, 11, 12], speaker: 'K', say: `odd 前进到 ${nodes[odd]}；even.next = odd.next，偶数位的人也越过它，拉住下一个偶数位的人；even 前进到 ${nm(nodes, even)}。` })
  }
  nx[odd] = eh
  S({ ...view(nodes, nx, { marks: marks(), pointers: P(), hot: [odd] }), vars: V(), line: 13, speaker: 'K', mood: 'surprised', say: `两队都拉好了。把奇数队的队尾 ${nodes[odd]} 接上偶数队的队头：odd.next = even_head。` })
  S({ ...view(nodes, nx, { marks: marks(), pointers: [ptr('head', 0)] }), vars: V(), line: 14, speaker: 'K', mood: 'happy', say: `头节点没变，返回 head。答案 = [${walk(nodes, nx, 0).join(',')}]。` })
  return steps
}
