// Leetcode 86 · 分隔链表
// 故事：排队的人按身高分到两队，最后把两队接起来。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def partition(self, head: Optional[ListNode], x: int) -> Optional[ListNode]:
        small = s = ListNode()
        big = b = ListNode()
        while head:
            if head.val < x:
                s.next = head
                s = head
            else:
                b.next = head
                b = head
            head = head.next
        b.next = None
        s.next = big.next
        return small.next
`

export function trace({ head = [], x = 0 } = {}) {
  const vals = (Array.isArray(head) ? head : String(head).split(',').filter((v) => v.trim() !== '')).map(Number)
  x = Number(x)
  if (vals.length > 8 || vals.some((v) => !Number.isInteger(v)) || !Number.isInteger(x)) return only([], T('链表最多 8 个整数，x 是整数。', 'At most 8 integers in the list; x is an integer.'))
  const { steps, snap } = makeRecorder([])
  const small = []
  const big = []
  const S = (i, o) => snap({
    cells: [],
    lists: [
      { label: T('原链表', 'original'), nodes: vals.map(String), marks: Object.fromEntries(vals.map((_, k) => [k, k < i ? 'ext' : k === i ? 'probe' : null]).filter((e) => e[1])), pointers: [{ name: 'head', index: Math.min(i, vals.length) }] },
      { label: T(`小于 ${x}`, `less than ${x}`), nodes: ['S', ...small.map(String)], marks: { 0: 'ext' } },
      { label: T(`大于等于 ${x}`, `${x} or more`), nodes: ['B', ...big.map(String)], marks: { 0: 'ext' } },
    ],
    vars: [{ name: 'x', value: x }],
    ...o,
  })
  S(0, { line: [3, 4], speaker: 'K', say: T('开两条新链表，各放一个哨兵头：S 收小的，B 收其余的。', 'Start two new lists with dummy heads: S collects the small values, B the rest.') })
  vals.forEach((v, i) => {
    const low = v < x
    ;(low ? small : big).push(v)
    S(i + 1, { line: low ? [6, 7, 8, 12] : [9, 10, 11, 12], speaker: 'K', say: low ? T(`${v} 小于 ${x}，接到 S 队尾。`, `${v} is less than ${x}: append it to S.`) : T(`${v} 不小于 ${x}，接到 B 队尾。`, `${v} is not less than ${x}: append it to B.`) })
  })
  const out = [...small, ...big]
  snap({ cells: [], lists: [{ label: T('接好的链表', 'joined'), nodes: out.map(String), marks: Object.fromEntries(small.map((_, k) => [k, 'add'])) }], line: [13, 14, 15], speaker: 'K', mood: 'happy', say: T(`B 队尾断开，S 队尾接上 B 队，组内顺序没变。答案 = [${out.join(',')}]。`, `Cut the tail of B and hang B after S; order within each group is kept. Answer = [${out.join(',')}].`) })
  return steps
}
