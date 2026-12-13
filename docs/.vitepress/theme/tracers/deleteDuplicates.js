// Leetcode 83 · 删除排序链表中的重复元素
// 故事：排好队的小朋友，如果后面的人和自己穿一样的号码，就让他离队（拉手的箭头直接跳过他）。
import { makeRecorder, only } from './_kit.js'
import { chain, ptr, view, checkVals, walk } from './_list.js'

export const code = `class Solution:
    def deleteDuplicates(self, head: Optional[ListNode]) -> Optional[ListNode]:
        curr = head
        while curr and curr.next:
            if curr.val == curr.next.val:
                curr.next = curr.next.next
            else:
                curr = curr.next
        return head
`

export function trace({ head = [] } = {}) {
  const nodes = head.map(String)
  const bad = checkVals(head) || (head.some((v, i) => i && v < head[i - 1]) ? '链表要从小到大排好序（可以有重复）。' : null)
  if (bad) return only([], bad)
  const n = nodes.length
  const nx = chain(n)
  const { steps, snap } = makeRecorder([])
  const S = (o) => snap({ cells: [], ...o })
  const gone = new Set()
  const marks = (extra = {}) => { const m = {}; gone.forEach((i) => { m[i] = 'drop' }); return { ...m, ...extra } }
  const V = (c) => [{ name: 'curr', value: c === null ? 'None' : nodes[c] }]
  if (!n) { S({ ...view(nodes, nx), vars: [], line: [3, 4, 9], speaker: 'K', say: '空链表，直接返回。答案 = []。' }); return steps }
  let curr = 0
  S({ ...view(nodes, nx, { pointers: [ptr('head', 0), ptr('curr', 0)] }), vars: V(0), line: 3, speaker: 'K', say: '排好序的链表，重复的数字一定挨在一起。curr 从头节点出发，每次只看它和它后面那个。' })
  while (curr !== null && nx[curr] !== null) {
    const nn = nx[curr]
    if (nodes[curr] === nodes[nn]) {
      const after = nx[nn]
      nx[curr] = after
      gone.add(nn)
      S({ ...view(nodes, nx, { marks: marks({ [curr]: 'probe' }), pointers: [ptr('head', 0), ptr('curr', curr)], hot: [curr] }), vars: V(curr), line: [4, 5, 6], speaker: 'K', mood: 'surprised', say: `${nodes[curr]} 和后面的 ${nodes[nn]} 一样：让 curr.next 直接指向 curr.next.next，把重复的那个跳过去。curr 不动，因为新的下一个可能还是重复。` })
    } else {
      S({ ...view(nodes, nx, { marks: marks({ [curr]: 'probe', [nn]: 'probe' }), pointers: [ptr('head', 0), ptr('curr', curr)] }), vars: V(curr), line: [4, 5, 7, 8], speaker: 'K', say: `${nodes[curr]} 和后面的 ${nodes[nn]} 不一样，没有重复，curr 前进到 ${nodes[nn]}。` })
      curr = nn
    }
  }
  const res = walk(nodes, nx, 0)
  S({ ...view(nodes, nx, { marks: marks(), pointers: [ptr('head', 0), ptr('curr', curr)] }), vars: V(curr), line: 9, speaker: 'K', mood: 'happy', say: `curr 走到最后一个节点，后面没有了，循环结束。头节点没变，返回 head。答案 = [${res.join(',')}]。` })
  return steps
}
