// (English narration)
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
  if (head.length < 2) return only([], 'Please enter at least two nodes.')
  if (head.length > 9) return only([], 'At most 9 nodes.')
  const nodes = head.map(String)
  const n = nodes.length
  const nx = chain(n)
  const { steps, snap } = makeRecorder([])
  const S = (o) => snap({ cells: [], ...o })
  const pts = []
  const marks = (extra = {}) => { const m = {}; pts.forEach((i) => { m[i] = 'warn' }); return { ...m, ...extra } }
  const V = (pos) => [{ name: 'pos', value: pos }, { name: 'critical_points', value: '[' + pts.join(',') + ']' }]
  let pos = 1
  S({ ...view(nodes, nx, { marks: marks(), pointers: [ptr('prev', 0), ptr('curr', 1)] }), vars: V(pos), line: [3, 4, 5, 6], speaker: 'K', say: 'A critical point is bigger than both neighbours (peak) or smaller (valley). The first and last lack two neighbours, so curr starts at the 2nd node (index 1).' })
  for (let c = 1; c < n - 1; c++) {
    const a = head[c - 1], b = head[c], d = head[c + 1]
    const peak = b > a && b > d
    const valley = b < a && b < d
    if (peak || valley) pts.push(c)
    S({ ...view(nodes, nx, { marks: marks({ [c - 1]: 'probe', [c + 1]: 'probe', ...(pts.includes(c) ? { [c]: 'warn' } : { [c]: 'probe' }) }), pointers: [ptr('prev', c - 1), ptr('curr', c)] }), vars: V(c), line: pts.includes(c) ? [7, 8, 9] : [7, 8], speaker: 'K', mood: pts.includes(c) ? 'surprised' : 'calm', say: `The neighbours of ${b} are ${a} and ${d}: ${peak ? `bigger than both, a peak! Record index ${c}.` : valley ? `smaller than both, a valley! Record index ${c}.` : 'neither a peak nor a valley.'}` })
  }
  if (pts.length < 2) {
    S({ ...view(nodes, nx, { marks: marks() }), vars: V(n - 1), line: [13, 14], speaker: 'K', mood: 'happy', say: `There are only ${pts.length} critical point(s), fewer than two, so there is no “distance”. Answer = [-1,-1].` })
    return steps
  }
  let mn = Infinity
  for (let i = 1; i < pts.length; i++) mn = Math.min(mn, pts[i] - pts[i - 1])
  const mx = pts[pts.length - 1] - pts[0]
  S({ ...view(nodes, nx, { marks: marks() }), vars: [{ name: 'critical_points', value: '[' + pts.join(',') + ']' }, { name: 'min_distance', value: mn }, { name: 'max_distance', value: mx }], line: [15, 16], speaker: 'K', mood: 'happy', say: `Critical point indices [${pts.join(',')}]. The minimum distance is the smallest between neighbouring ones, ${mn}; the maximum is last minus first: ${pts[pts.length - 1]} − ${pts[0]} = ${mx}.` })
  S({ ...view(nodes, nx, { marks: marks() }), vars: [{ name: 'min_distance', value: mn }, { name: 'max_distance', value: mx }], line: 17, speaker: 'K', mood: 'happy', say: `Answer = [${mn},${mx}].` })
  return steps
}
