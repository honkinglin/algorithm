// Leetcode 2058 · 找出临界点之间的最小和最大距离
// 故事：沿着链表走一遍，每个人和前后邻居比身高，比两边都高或都矮的就是「临界点」。
import { makeRecorder, only } from './_kit.js'
import { chain, ptr, view, at, nm } from './_list.js'

export const code = `class Solution:
    def nodesBetweenCriticalPoints(self, head: Optional[ListNode]) -> List[int]:
        pos = 1
        prev = head
        curr = head.next
        critical_points = []
        while curr and curr.next:
            if (curr.val > prev.val and curr.val > curr.next.val) or (curr.val < prev.val and curr.val < curr.next.val):
                critical_points.append(pos)
            prev = curr
            curr = curr.next
            pos += 1
        if len(critical_points) < 2:
            return [-1, -1]
        min_distance = min(b - a for a, b in zip(critical_points, critical_points[1:]))
        max_distance = critical_points[-1] - critical_points[0]
        return [min_distance, max_distance]
`

export function trace({ head = [] } = {}) {
  if (head.length < 2) return only([], '请输入至少两个节点。')
  if (head.length > 9) return only([], '最多 9 个节点。')
  const nodes = head.map(String)
  const n = nodes.length
  const nx = chain(n)
  const { steps, snap } = makeRecorder([])
  const S = (o) => snap({ cells: [], ...o })
  const pts = []
  const marks = (extra = {}) => { const m = {}; pts.forEach((i) => { m[i] = 'warn' }); return { ...m, ...extra } }
  const V = (pos) => [{ name: 'pos', value: pos }, { name: 'critical_points', value: '[' + pts.join(',') + ']' }]
  let pos = 1
  S({ ...view(nodes, nx, { marks: marks(), pointers: [ptr('prev', 0), ptr('curr', 1)] }), vars: V(pos), line: [3, 4, 5, 6], speaker: 'K', say: '临界点：比前后两个邻居都大（山峰）或都小（山谷）。第一个和最后一个没有两个邻居，不可能是临界点，所以 curr 从第 2 个（下标 1）开始。' })
  for (let c = 1; c < n - 1; c++) {
    const a = head[c - 1], b = head[c], d = head[c + 1]
    const peak = b > a && b > d
    const valley = b < a && b < d
    if (peak || valley) pts.push(c)
    S({ ...view(nodes, nx, { marks: marks({ [c - 1]: 'probe', [c + 1]: 'probe', ...(pts.includes(c) ? { [c]: 'warn' } : { [c]: 'probe' }) }), pointers: [ptr('prev', c - 1), ptr('curr', c)] }), vars: V(c), line: pts.includes(c) ? [7, 8, 9] : [7, 8], speaker: 'K', mood: pts.includes(c) ? 'surprised' : 'calm', say: `${b} 的邻居是 ${a} 和 ${d}：${peak ? `比两边都大，是山峰！记下下标 ${c}。` : valley ? `比两边都小，是山谷！记下下标 ${c}。` : '不是山峰也不是山谷。'}` })
  }
  if (pts.length < 2) {
    S({ ...view(nodes, nx, { marks: marks() }), vars: V(n - 1), line: [13, 14], speaker: 'K', mood: 'happy', say: `临界点只有 ${pts.length} 个，不够两个，没有「距离」可言。答案 = [-1,-1]。` })
    return steps
  }
  let mn = Infinity
  for (let i = 1; i < pts.length; i++) mn = Math.min(mn, pts[i] - pts[i - 1])
  const mx = pts[pts.length - 1] - pts[0]
  S({ ...view(nodes, nx, { marks: marks() }), vars: [{ name: 'critical_points', value: '[' + pts.join(',') + ']' }, { name: 'min_distance', value: mn }, { name: 'max_distance', value: mx }], line: [15, 16], speaker: 'K', mood: 'happy', say: `临界点下标 [${pts.join(',')}]。最小距离是相邻两个之间最小的 ${mn}；最大距离是最后一个减第一个：${pts[pts.length - 1]} − ${pts[0]} = ${mx}。` })
  S({ ...view(nodes, nx, { marks: marks() }), vars: [{ name: 'min_distance', value: mn }, { name: 'max_distance', value: mx }], line: 17, speaker: 'K', mood: 'happy', say: `答案 = [${mn},${mx}]。` })
  return steps
}
