// Leetcode 1499 · 满足不等式的最大值
// 故事：把式子拆开：右边的点带来 x + y，左边的点只看 y - x；队首留着最好的左边点。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def findMaxValueOfEquation(self, points: List[List[int]], k: int) -> int:
        q = deque()
        best = -inf
        for x, y in points:
            while q and x - q[0][0] > k:
                q.popleft()
            if q:
                best = max(best, x + y + q[0][1])
            while q and q[-1][1] <= y - x:
                q.pop()
            q.append((x, y - x))
        return best
`

const parse = (v) => (Array.isArray(v) ? v : String(v ?? '').split(/[;；]/).map((r) => (r.match(/-?\d+/g) || []).map(Number)).filter((r) => r.length))

export function trace({ points = [], k = 1 } = {}) {
  const P = parse(points)
  const ok = P.length >= 2 && P.length <= 8 && P.every((p, i) => p.length === 2 && (!i || p[0] > P[i - 1][0])) && P.some((p, i) => i && p[0] - P[i - 1][0] <= k)
  if (!ok) return only([], T('points 写成 1,3;2,0;5,10（2 到 8 个点，x 严格递增），并且至少有一对点的 x 差不超过 k。', 'Write points like 1,3;2,0;5,10 (2 to 8 points, x strictly increasing), with at least one pair whose x gap is at most k.'))
  const { steps, snap } = makeRecorder([])
  const q = []
  let best = -Infinity
  const S = (i, o) => snap({
    cells: [],
    table: { cols: P.map((_, j) => j), rows: [['x', 0], ['y', 1]].map(([label, c]) => ({ label, cells: P.map((p) => String(p[c])), marks: i === null ? {} : { [i]: 'probe' } })) },
    stack: { type: 'queue', items: q.map(([x, d]) => `x${x}:${d}`), label: 'y-x' },
    vars: [{ name: 'best', value: best === -Infinity ? '-∞' : best }],
    ...o,
  })
  S(null, { line: [3, 4], speaker: 'K', say: T(`要求 yi + yj + |xi - xj| 最大，且 x 差 ≤ ${k}。x 递增，所以式子 = (xj + yj) + (yi - xi)。`, `Maximise yi + yj + |xi - xj| with x gap at most ${k}. Since x increases, it equals (xj + yj) + (yi - xi).`) })
  P.forEach(([x, y], i) => {
    let gone = 0
    while (q.length && x - q[0][0] > k) { q.shift(); gone++ }
    let val = null
    if (q.length) {
      val = x + y + q[0][1]
      best = Math.max(best, val)
    }
    S(i, { line: val === null ? [6, 7] : [6, 7, 8, 9], speaker: 'K', say: `${gone ? T(`${gone} 个太远的点出队。`, `${gone} point${gone === 1 ? '' : 's'} too far away leave. `) : ''}${val === null ? T('队里没有可配对的点。', 'No partner in the queue.') : T(`和队首配对：${x} + ${y} + (${q[0][1]}) = ${val}。`, `Pair with the front: ${x} + ${y} + (${q[0][1]}) = ${val}.`)}` })
    while (q.length && q[q.length - 1][1] <= y - x) q.pop()
    q.push([x, y - x])
    S(i, { line: [10, 11, 12], speaker: 'K', say: T(`这个点的 y - x = ${y - x} 入队，比它差的旧点不会再被选中，丢掉。`, `Enqueue this point with y - x = ${y - x}; older points that are no better are dropped.`) })
  })
  S(null, { line: 13, speaker: 'K', mood: 'happy', say: T(`所有点看完了。答案 = ${best}。`, `All points are processed. Answer = ${best}.`) })
  return steps
}
