// Leetcode 23 · 合并 K 个升序链表
// 故事：几支排好的队伍办淘汰赛：两两合成一队，一轮一轮合到只剩一队。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def mergeKLists(self, lists: List[Optional[ListNode]]) -> Optional[ListNode]:
        def merge(a, b):
            dummy = tail = ListNode()
            while a and b:
                if a.val <= b.val:
                    tail.next, a = a, a.next
                else:
                    tail.next, b = b, b.next
                tail = tail.next
            tail.next = a or b
            return dummy.next
        while len(lists) > 1:
            lists = [merge(lists[i], lists[i + 1]) if i + 1 < len(lists) else lists[i]
                     for i in range(0, len(lists), 2)]
        return lists[0] if lists else None
`

const parse = (v) =>
  Array.isArray(v)
    ? v
    : String(v ?? '').trim() ? String(v).split(/[;；]/).map((r) => (r.match(/-?\d+/g) || []).map(Number)) : []

export function trace({ lists = [] } = {}) {
  let cur = parse(lists)
  const total = cur.reduce((s, l) => s + l.length, 0)
  if (cur.length > 5 || total > 10) return only([], T('最多 5 条链表、共 10 个节点。', 'At most 5 lists and 10 nodes in total.'))
  if (cur.some((l) => l.some((v, i) => i && l[i - 1] > v))) return only([], T('每条链表都要从小到大排好，链表之间用分号分开。', 'Each list must be sorted; separate the lists with semicolons.'))
  const { steps, snap } = makeRecorder([])
  const L = (label, vals, o = {}) => ({ label, nodes: vals.map(String), ...o })
  const all = (ls) => (ls.length ? ls.map((l, i) => L(`lists[${i}]`, l)) : [L('lists', [])])
  const S = (o) => snap({ cells: [], vars: [], ...o })
  S({ lists: all(cur), line: [2, 13], speaker: 'K', say: T(`一共 ${cur.length} 条有序链表。每一轮两两合并，直到只剩一条。`, `There are ${cur.length} sorted lists. Each round merges them in pairs until one is left.`) })
  let round = 0
  while (cur.length > 1) {
    round++
    const next = []
    for (let i = 0; i < cur.length; i += 2) {
      if (i + 1 === cur.length) {
        next.push(cur[i])
        S({ lists: all([cur[i]]), line: [14, 15], speaker: 'K', say: T(`第 ${round} 轮：有一条落单，直接进下一轮。`, `Round ${round}: one list has no partner and advances as is.`) })
        continue
      }
      const a = cur[i]
      const b = cur[i + 1]
      const out = []
      let x = 0
      let y = 0
      const view = () => [
        L('a', a, { pointers: [{ name: 'a', index: x }], marks: Object.fromEntries(a.slice(0, x).map((_, k) => [k, 'drop'])) }),
        L('b', b, { pointers: [{ name: 'b', index: y }], marks: Object.fromEntries(b.slice(0, y).map((_, k) => [k, 'drop'])) }),
        L('out', out, { marks: out.length ? { [out.length - 1]: 'add' } : {} }),
      ]
      S({ lists: view(), line: [3, 4], speaker: 'K', say: T(`第 ${round} 轮：拿两条链表来合并。`, `Round ${round}: take two lists to merge.`) })
      while (x < a.length && y < b.length) {
        const left = a[x] <= b[y]
        const v = left ? a[x++] : b[y++]
        const other = left ? b[y] : a[x]
        out.push(v)
        S({ lists: view(), line: left ? [6, 7, 10] : [8, 9, 10], speaker: 'K', say: left ? T(`a 头上的 ${v} 不比 b 头上的 ${other} 大，接上 ${v}。`, `Head of a, ${v}, is not larger than head of b, ${other}: append ${v}.`) : T(`b 头上的 ${v} 更小，接上 ${v}。`, `Head of b, ${v}, is smaller: append ${v}.`) })
      }
      if (x < a.length || y < b.length) {
        out.push(...a.slice(x), ...b.slice(y))
        x = a.length
        y = b.length
        S({ lists: view(), line: 11, speaker: 'K', say: T('有一边用完了，另一边剩下的整段接上。', 'One side is used up, so attach the rest of the other in one go.') })
      }
      next.push(out)
    }
    cur = next
    S({ lists: all(cur), line: [13, 14, 15], speaker: 'K', say: T(`第 ${round} 轮结束，还剩 ${cur.length} 条。`, `Round ${round} is over; ${cur.length} left.`) })
  }
  const res = cur[0] ?? []
  S({ lists: [L('out', res, { marks: Object.fromEntries(res.map((_, k) => [k, 'add'])) })], line: 16, speaker: 'K', mood: 'happy', say: T(`合并完成。答案 = ${JSON.stringify(res)}。`, `All merged. Answer = ${JSON.stringify(res)}.`) })
  return steps
}
