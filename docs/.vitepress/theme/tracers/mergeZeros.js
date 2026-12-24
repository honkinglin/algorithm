// Leetcode 2181 · 合并零之间的节点
// 故事：记账本：两个 0 之间是一天的账，遇到 0 就结账，写一个总数。
import { makeRecorder, only } from './_kit.js'
import { chain, ptr, view } from './_list.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def mergeNodes(self, head: Optional[ListNode]) -> Optional[ListNode]:
        dummy = tail = ListNode()
        total, cur = 0, head.next
        while cur:
            if cur.val:
                total += cur.val
            else:
                tail.next = ListNode(total)
                tail, total = tail.next, 0
            cur = cur.next
        return dummy.next
`

export function trace({ head = [] } = {}) {
  const n = head.length
  if (n < 3 || n > 12 || head[0] !== 0 || head[n - 1] !== 0 || head.some((v, i) => v < 0 || (i && v === 0 && head[i - 1] === 0))) return only([], T('链表要以 0 开头、以 0 结尾，没有连续的 0，最多 12 个节点。', 'The list must start and end with 0, have no two zeros in a row, and hold at most 12 nodes.'))
  const nodes = head.map(String)
  const nx = chain(n)
  const { steps, snap } = makeRecorder([])
  const res = []
  let total = 0
  const S = (cur, marks, o) => {
    const main = view(nodes, nx, { marks, pointers: [ptr('cur', cur)] }).list
    const out = view(res.map(String), chain(res.length), { marks: res.length ? { [res.length - 1]: 'add' } : {}, label: T('结果', 'result') }).list
    snap({ cells: [], lists: [main, out], vars: [{ name: 'total', value: total }], ...o })
  }
  S(1, { 0: 'drop' }, { line: [3, 4], speaker: 'K', say: T('第一个 0 只是开头，从它后面开始记账。', 'The first 0 only opens the book; start counting after it.') })
  for (let i = 1; i < n; i++) {
    if (head[i]) {
      total += head[i]
      S(i, { [i]: 'probe' }, { line: [5, 6, 7, 11], speaker: 'K', say: T(`记上 ${head[i]}，这一段累计 ${total}。`, `Add ${head[i]}; this segment totals ${total}.`) })
    } else {
      res.push(total)
      const sum = total
      total = 0
      S(i, { [i]: 'warn' }, { line: [8, 9, 10], speaker: 'K', mood: 'happy', say: T(`碰到 0：结账，结果链表接上 ${sum}，total 清零。`, `A 0: close the segment, append ${sum} to the result and reset total.`) })
    }
  }
  S(null, {}, { line: 12, speaker: 'K', mood: 'happy', say: T(`账记完了。答案 = [${res.join(',')}]。`, `The book is done. Answer = [${res.join(',')}].`) })
  return steps
}
