// Leetcode 148 · 排序链表
// 故事：把队伍对半分到只剩一个人，再两队两队按个子合并。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def sortList(self, head: Optional[ListNode]) -> Optional[ListNode]:
        if not head or not head.next:
            return head
        slow, fast = head, head.next
        while fast and fast.next:
            slow, fast = slow.next, fast.next.next
        mid, slow.next = slow.next, None
        a, b = self.sortList(head), self.sortList(mid)
        dummy = tail = ListNode()
        while a and b:
            if a.val <= b.val:
                tail.next, a = a, a.next
            else:
                tail.next, b = b, b.next
            tail = tail.next
        tail.next = a or b
        return dummy.next
`

export function trace({ head = [] } = {}) {
  if (head.length > 8) return only([], T('链表最多 8 个节点。', 'At most 8 nodes.'))
  const { steps, snap } = makeRecorder([])
  const show = (arr) => `[${arr.join(',')}]`
  const list = (label, arr) => ({ label, nodes: arr.map(String) })
  const S = (lists, o) => snap({ cells: [], vars: [], lists, ...o })
  if (head.length < 2) {
    S(head.length ? [list('head', head)] : [list('head', [])], { line: [3, 4], speaker: 'K', say: T(`不到两个节点，本来就有序。答案 = ${show(head)}。`, `Fewer than two nodes is already sorted. Answer = ${show(head)}.`) })
    return steps
  }
  const sort = (arr) => {
    if (arr.length < 2) return arr
    const h = Math.ceil(arr.length / 2)
    const a = arr.slice(0, h)
    const b = arr.slice(h)
    S([list('head', a), list('mid', b)], { line: [5, 6, 7, 8], speaker: 'K', say: T(`${show(arr)} 从中间断开。`, `Cut ${show(arr)} in the middle.`) })
    const x = sort(a)
    const y = sort(b)
    const out = []
    let i = 0
    let j = 0
    while (i < x.length && j < y.length) out.push(x[i] <= y[j] ? x[i++] : y[j++])
    out.push(...x.slice(i), ...y.slice(j))
    S([list('a', x), list('b', y), list('new', out)], { line: [11, 12, 13, 14, 15, 16, 17], speaker: 'K', mood: 'happy', say: T(`合并 ${show(x)} 和 ${show(y)}：每次接上较小的那个，得到 ${show(out)}。`, `Merge ${show(x)} and ${show(y)}: always attach the smaller head, giving ${show(out)}.`) })
    return out
  }
  S([list('head', head)], { line: 9, speaker: 'K', say: T('归并排序：先一直对半切，再从小段合并回来。', 'Merge sort: keep halving, then merge the small pieces back.') })
  const out = sort(head)
  S([list('head', out)], { line: 18, speaker: 'K', mood: 'happy', say: T(`全部合并完成。答案 = ${show(out)}。`, `Everything is merged. Answer = ${show(out)}.`) })
  return steps
}
