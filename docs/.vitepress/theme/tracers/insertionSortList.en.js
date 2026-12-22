// (English narration)
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def insertionSortList(self, head: Optional[ListNode]) -> Optional[ListNode]:
        dummy = ListNode(0)
        curr = head
        while curr:
            currNext = curr.next
            prev = dummy
            while prev.next and prev.next.val < curr.val:
                prev = prev.next
            prevNext = prev.next
            prev.next = curr
            curr.next = prevNext
            curr = currNext
        return dummy.next
`

export function trace({ head = [] } = {}) {
  if (!head.length) return only([], 'Please enter at least one node.')
  if (head.length > 7) return only([], 'At most 7 nodes.')
  const { steps, snap } = makeRecorder([])
  const S = (o) => snap({ cells: [], ...o })
  const sorted = [] // 已排好的值
  const rest = head.slice()
  const frame = (restMarks, sortedMarks, prevIdx, hot) => ({
    lists: [
      { label: 'to sort', nodes: rest.map(String), marks: restMarks, pointers: rest.length ? [{ name: 'curr', index: 0 }] : [] },
      { label: 'sorted', nodes: ['D', ...sorted.map(String)], marks: { 0: 'ext', ...sortedMarks }, pointers: prevIdx === null ? [] : [{ name: 'prev', index: prevIdx }], hot: hot ?? [] },
    ],
  })
  S({ ...frame({}, {}, null), vars: [], line: [3, 4], speaker: 'K', say: 'The top row is the unsorted line, the bottom row the sorted one (it starts with the sentinel D and is still empty). Each time take the head of the top and insert it at the right place below.' })
  while (rest.length) {
    const x = rest[0]
    let k = 0
    while (k < sorted.length && sorted[k] < x) k++
    const passed = {}
    for (let i = 1; i <= k; i++) passed[i] = 'probe'
    S({ ...frame({ 0: 'probe' }, passed, k), vars: [{ name: 'curr.val', value: x }], line: [5, 6, 7, 8, 9], speaker: 'K', say: k === 0 ? `Take ${x}. prev starts at D, and ${sorted.length ? `the ${sorted[0]} after D is not smaller than ${x}` : 'nothing follows D'}, so the place is right after D.` : `Take ${x}. prev starts at D, skips the ${k} node(s) smaller than ${x} and stops on ${sorted[k - 1]}: ${x} goes after it.` })
    rest.shift()
    sorted.splice(k, 0, x)
    S({ ...frame({}, { [k + 1]: 'add' }, k, [k]), vars: [{ name: 'curr.val', value: x }], line: [10, 11, 12, 13], speaker: 'K', mood: 'surprised', say: `Insert: prev.next = curr, curr.next = prevNext. The sorted line is now [${sorted.join(',')}].` })
  }
  S({ ...frame({}, {}, null), vars: [], line: 14, speaker: 'K', mood: 'happy', say: `The unsorted line is empty. Return dummy.next. Answer = [${sorted.join(',')}].` })
  return steps
}
