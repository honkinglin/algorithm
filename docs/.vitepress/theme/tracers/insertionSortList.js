// Leetcode 147 · 对链表进行插入排序
// 故事：左边是还没排的队伍，右边是已经排好的队伍。每次从左边队头拎一个人，从排好队伍的最前面开始找位置，插进去。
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
  if (!head.length) return only([], '请输入至少一个节点。')
  if (head.length > 7) return only([], '最多 7 个节点。')
  const { steps, snap } = makeRecorder([])
  const S = (o) => snap({ cells: [], ...o })
  const sorted = [] // 已排好的值
  const rest = head.slice()
  const frame = (restMarks, sortedMarks, prevIdx, hot) => ({
    lists: [
      { label: '待排序', nodes: rest.map(String), marks: restMarks, pointers: rest.length ? [{ name: 'curr', index: 0 }] : [] },
      { label: '已排好', nodes: ['D', ...sorted.map(String)], marks: { 0: 'ext', ...sortedMarks }, pointers: prevIdx === null ? [] : [{ name: 'prev', index: prevIdx }], hot: hot ?? [] },
    ],
  })
  S({ ...frame({}, {}, null), vars: [], line: [3, 4], speaker: 'K', say: '上面一行是还没排的队伍，下面一行是已经排好的队伍（以哨兵 D 开头，现在还是空的）。每次从上面队头拎一个人，插到下面合适的位置。' })
  while (rest.length) {
    const x = rest[0]
    let k = 0
    while (k < sorted.length && sorted[k] < x) k++
    const passed = {}
    for (let i = 1; i <= k; i++) passed[i] = 'probe'
    S({ ...frame({ 0: 'probe' }, passed, k), vars: [{ name: 'curr.val', value: x }], line: [5, 6, 7, 8, 9], speaker: 'K', say: k === 0 ? `拎出 ${x}。prev 从 D 出发，D 后面${sorted.length ? `的 ${sorted[0]} 不比 ${x} 小` : '没有人'}，位置就在 D 后面。` : `拎出 ${x}。prev 从 D 出发，一路跳过比 ${x} 小的 ${k} 个人，停在 ${sorted[k - 1]} 上：${x} 要插在它后面。` })
    rest.shift()
    sorted.splice(k, 0, x)
    S({ ...frame({}, { [k + 1]: 'add' }, k, [k]), vars: [{ name: 'curr.val', value: x }], line: [10, 11, 12, 13], speaker: 'K', mood: 'surprised', say: `插进去：prev.next = curr，curr.next = prevNext。现在排好的队伍是 [${sorted.join(',')}]。` })
  }
  S({ ...frame({}, {}, null), vars: [], line: 14, speaker: 'K', mood: 'happy', say: `待排序的队伍空了。返回 dummy.next。答案 = [${sorted.join(',')}]。` })
  return steps
}
