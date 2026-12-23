// Leetcode 21 · 合并两个有序链表
// 故事：两队从矮到高排好的人合成一队：每次比较两个队首，矮的那个先走。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def mergeTwoLists(self, list1: Optional[ListNode], list2: Optional[ListNode]) -> Optional[ListNode]:
        dummy = tail = ListNode()
        while list1 and list2:
            if list1.val <= list2.val:
                tail.next = list1
                list1 = list1.next
            else:
                tail.next = list2
                list2 = list2.next
            tail = tail.next
        tail.next = list1 or list2
        return dummy.next
`

export function trace({ list1 = [], list2 = [] } = {}) {
  if (list1.length > 6 || list2.length > 6) return only([], T('每个链表最多 6 个节点。', 'At most 6 nodes per list.'))
  const sorted = (a) => a.every((v, i) => !i || a[i - 1] <= v)
  if (!sorted(list1) || !sorted(list2)) return only([], T('两个链表都要从小到大排好。', 'Both lists must be sorted in ascending order.'))
  const { steps, snap } = makeRecorder([])
  const A = list1.map(String)
  const B = list2.map(String)
  const res = ['D']
  let i = 0
  let j = 0
  const frame = (hot) => {
    const marks = (k, n) => Object.fromEntries(Array.from({ length: n }, (_, x) => [x, x < k ? 'drop' : x === k ? 'probe' : null]).filter((e) => e[1]))
    const mr = Object.fromEntries(res.map((_, x) => [x, x ? 'add' : 'ext']))
    return {
      lists: [
        { label: 'list1', nodes: [...A], marks: marks(i, A.length), pointers: [{ name: 'list1', index: i }] },
        { label: 'list2', nodes: [...B], marks: marks(j, B.length), pointers: [{ name: 'list2', index: j }] },
        { label: T('结果', 'result'), nodes: [...res], marks: mr, pointers: [{ name: 'tail', index: res.length - 1 }], hot: hot && res.length > 1 ? [res.length - 2] : [] },
      ],
    }
  }
  const S = (o) => snap({ cells: [], vars: [], ...o })
  S({ ...frame(), line: 3, speaker: 'K', say: T('先放一个哨兵 D 当结果的起点，tail 指着结果的队尾。', 'Put a sentinel D at the start of the result; tail points at the end of the result.') })
  while (i < A.length && j < B.length) {
    const first = list1[i] <= list2[j]
    const v = first ? list1[i] : list2[j]
    const say = T(`队首 ${list1[i]} 和 ${list2[j]}：` + (list1[i] === list2[j] ? `一样大，先拿 list1 的 ${v}。` : `${v} 更小，从 ${first ? 'list1' : 'list2'} 接到结果后面。`), `Heads ${list1[i]} and ${list2[j]}: ` + (list1[i] === list2[j] ? `equal, take ${v} from list1.` : `${v} is smaller, move it from ${first ? 'list1' : 'list2'} to the result.`))
    res.push(String(v))
    if (first) i++
    else j++
    S({ ...frame(true), line: first ? [4, 5, 6, 7, 11] : [4, 5, 9, 10, 11], speaker: 'K', say })
  }
  const restA = list1.slice(i)
  const restB = list2.slice(j)
  const rest = restA.length ? restA : restB
  res.push(...rest.map(String))
  i = A.length
  j = B.length
  S({ ...frame(), line: 12, speaker: 'K', mood: 'happy', say: rest.length ? T(`一边已经空了。另一边剩下的 ${JSON.stringify(rest)} 本来就有序，整段接上。`, `One side is empty. The remaining ${JSON.stringify(rest)} is already sorted, so attach it whole.`) : T('两边都空了，没有剩下的要接。', 'Both sides are empty, nothing left to attach.') })
  S({ ...frame(), line: 13, speaker: 'K', mood: 'happy', say: T(`哨兵后面就是合并好的链表。答案 = [${res.slice(1).join(',')}]。`, `The merged list is everything after the sentinel. Answer = [${res.slice(1).join(',')}].`) })
  return steps
}
