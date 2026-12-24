// Leetcode 160 · 相交链表
// 故事：两个人各走各的路，走完自己的就去走对方的，路程一样长，必然同时到路口。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def getIntersectionNode(self, headA: ListNode, headB: ListNode) -> Optional[ListNode]:
        a, b = headA, headB
        while a is not b:
            a = a.next if a else headB
            b = b.next if b else headA
        return a
`

export function trace({ onlyA = [], onlyB = [], common = [] } = {}) {
  if (onlyA.length > 4 || onlyB.length > 4 || common.length > 4) return only([], T('每一段最多 4 个节点。', 'At most 4 nodes per part.'))
  if (!(onlyA.length + common.length) || !(onlyB.length + common.length)) return only([], T('两条链表都不能为空。', 'Neither list may be empty.'))
  const { steps, snap } = makeRecorder([])
  const A = [...onlyA, ...common]
  const B = [...onlyB, ...common]
  // 节点用 [所在链表, 下标] 表示；公共段在两条链表里是同一个节点
  const id = (p) => {
    if (!p) return 'null'
    const [list, i] = p
    const own = list === 'A' ? onlyA.length : onlyB.length
    return i < own ? list + i : 'C' + (i - own)
  }
  const step = (p, other) => {
    if (!p) return [other, 0]
    const [list, i] = p
    return i + 1 < (list === 'A' ? A : B).length ? [list, i + 1] : null
  }
  let a = ['A', 0]
  let b = ['B', 0]
  const row = (list, vals, own) => {
    const pointers = []
    for (const [name, p] of [['a', a], ['b', b]]) if (p && p[0] === list) pointers.push({ name, index: p[1] })
    return { label: list, nodes: vals.map(String), pointers, marks: Object.fromEntries(common.map((_, k) => [own + k, 'ext'])) }
  }
  const where = (p) => (p ? T(`${p[0]} 的 ${(p[0] === 'A' ? A : B)[p[1]]}`, `${(p[0] === 'A' ? A : B)[p[1]]} on ${p[0]}`) : 'None')
  const S = (o) => snap({ cells: [], vars: [{ name: 'a', value: where(a) }, { name: 'b', value: where(b) }], lists: [row('A', A, onlyA.length), row('B', B, onlyB.length)], ...o })
  S({ line: 3, speaker: 'K', say: T('虚线框的节点是两条链表共用的。a、b 从两个头出发，每次各走一步。', 'Dashed nodes are shared by both lists. a and b start at the two heads and take one step each.') })
  while (id(a) !== id(b)) {
    const jumpA = !a
    const jumpB = !b
    a = step(a, 'B')
    b = step(b, 'A')
    S({ line: [4, 5, 6], speaker: 'K', say: jumpA || jumpB ? T(`走到头的人换到对方的起点：a 在 ${where(a)}，b 在 ${where(b)}。`, `Whoever ran out switches to the other head: a is at ${where(a)}, b is at ${where(b)}.`) : T(`a 走到 ${where(a)}，b 走到 ${where(b)}。`, `a moves to ${where(a)}, b to ${where(b)}.`) })
  }
  const hit = a ? common[a[1] - (a[0] === 'A' ? onlyA.length : onlyB.length)] : null
  if (a) S({ line: 7, speaker: 'K', mood: 'happy', say: T(`两人站在同一个节点上。答案 = ${hit}。`, `Both stand on the same node. Answer = ${hit}.`) })
  else S({ line: 7, speaker: 'K', say: T('两人同时走到 None，说明没有交点。答案 = null。', 'Both reach None together, so the lists do not intersect. Answer = null.') })
  return steps
}
