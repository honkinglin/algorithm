// Leetcode 2 · 两数相加（数字逆序存放）
// 故事：竖式加法，从个位加起。三条链表：l1、l2 和不断长出来的「和」。
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def addTwoNumbers(self, l1: Optional[ListNode], l2: Optional[ListNode]) -> Optional[ListNode]:
        dummy = ListNode(0)
        curr = dummy
        carry = 0
        while l1 or l2 or carry:
            val1 = l1.val if l1 else 0
            val2 = l2.val if l2 else 0
            total = val1 + val2 + carry
            carry = total // 10
            node_val = total % 10
            curr.next = ListNode(node_val)
            curr = curr.next
            if l1:
                l1 = l1.next
            if l2:
                l2 = l2.next
        return dummy.next
`

export function trace({ l1 = [], l2 = [] } = {}) {
  if (!l1.length || !l2.length) return only([], '两个链表都至少要有一个节点。')
  if (l1.length > 5 || l2.length > 5) return only([], '每个链表最多 5 个节点。')
  if ([...l1, ...l2].some((v) => v < 0 || v > 9)) return only([], '每个节点只能是 0 到 9 的一位数字。')
  const { steps, snap } = makeRecorder([])
  const res = ['D']
  let i1 = 0, i2 = 0, carry = 0
  const A = l1.map(String), B = l2.map(String)
  const at = (i, n) => (i >= n ? n : i)
  const frame = (hot, hotRes) => {
    const m1 = {}, m2 = {}, mr = { 0: 'ext' }
    for (let i = 0; i < i1; i++) m1[i] = 'drop'
    for (let i = 0; i < i2; i++) m2[i] = 'drop'
    if (i1 < A.length) m1[i1] = 'probe'
    if (i2 < B.length) m2[i2] = 'probe'
    for (let i = 1; i < res.length; i++) mr[i] = 'add'
    return {
      lists: [
        { label: 'l1', nodes: A, marks: m1, pointers: [{ name: 'l1', index: at(i1, A.length) }] },
        { label: 'l2', nodes: B, marks: m2, pointers: [{ name: 'l2', index: at(i2, B.length) }] },
        { label: '和', nodes: [...res], marks: mr, pointers: [{ name: 'curr', index: res.length - 1 }], hot: hotRes ? [res.length - 2] : [] },
      ],
    }
  }
  const S = (o) => snap({ cells: [], ...o })
  const V = (extra = []) => [{ name: 'carry', value: carry }, ...extra]
  S({ ...frame(), vars: V(), line: [3, 4, 5], speaker: 'K', say: '数字是逆序存的：第一个节点就是个位，正好可以像竖式加法一样从个位加起。先放哨兵 D（和链表的起点），curr 跟着它，carry（进位）= 0。' })
  while (i1 < A.length || i2 < B.length || carry) {
    const v1 = i1 < A.length ? l1[i1] : 0
    const v2 = i2 < B.length ? l2[i2] : 0
    const total = v1 + v2 + carry
    const oldCarry = carry
    carry = Math.floor(total / 10)
    const d = total % 10
    S({ ...frame(), vars: [{ name: 'val1', value: v1 }, { name: 'val2', value: v2 }, { name: 'carry(旧)', value: oldCarry }, { name: 'total', value: total }], line: [6, 7, 8, 9], speaker: 'K', mood: total >= 10 ? 'surprised' : 'calm', say: `这一位：${i1 < A.length ? v1 : '没有节点，当 0'} + ${i2 < B.length ? v2 : '没有节点，当 0'} + 进位 ${oldCarry} = ${total}${total >= 10 ? '，满 10 了' : ''}。` })
    res.push(String(d))
    if (i1 < A.length) i1++
    if (i2 < B.length) i2++
    S({ ...frame(true), vars: V([{ name: 'node_val', value: d }]), line: [10, 11, 12, 13, 14, 15, 16, 17], speaker: 'K', mood: 'happy', say: `这一位写 ${d}（total % 10），进位 ${carry}（total // 10）。把 ${d} 接到「和」的末尾，l1、l2 都往后走一位。` })
  }
  S({ ...frame(), vars: V(), line: 18, speaker: 'K', mood: 'happy', say: `l1、l2 都走完了，进位也是 0。返回 dummy.next。答案 = [${res.slice(1).join(',')}]。` })
  return steps
}
