// Leetcode 452 · 用最少数量的箭引爆气球
// 故事：按右端从左到右看气球，箭尽量往右射，一支多穿几个。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def findMinArrowShots(self, points: List[List[int]]) -> int:
        points.sort(key=lambda p: p[1])
        count, arrow = 0, -inf
        for start, end in points:
            if start > arrow:
                count += 1
                arrow = end
        return count
`

export function trace({ points = [] } = {}) {
  const P = (Array.isArray(points) ? points.map((p) => [...p]) : String(points).split(/[;；]/).filter((s) => s.trim()).map((s) => (s.match(/\d+/g) || []).map(Number)))
  if (!P.length || P.length > 6 || P.some((p) => p.length !== 2 || p[0] > p[1] || p[0] < 0 || p[1] > 16)) return only([], T('给 1 到 6 个气球「左,右」，分号分开，坐标在 0 到 16 之间。', 'Give 1 to 6 balloons as left,right, semicolon separated, with coordinates 0 to 16.'))
  P.sort((a, b) => a[1] - b[1])
  const { steps, snap } = makeRecorder([])
  const lo = Math.min(...P.map((p) => p[0]))
  const hi = Math.max(...P.map((p) => p[1]))
  const cols = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i)
  const arrows = []
  const burst = new Set()
  let cur = -1
  const S = (o) => snap({ cells: [], table: { cols, rows: P.map(([a, b], r) => ({ label: `${a},${b}`, cells: cols.map((x) => (x >= a && x <= b ? '●' : arrows.includes(x) ? '↑' : '·')), marks: Object.fromEntries(cols.map((x, c) => [c, x >= a && x <= b ? (arrows.includes(x) ? 'conflict' : r === cur ? 'probe' : burst.has(r) ? 'drop' : 'ext') : arrows.includes(x) ? 'warn' : null]).filter((e) => e[1])) })) }, vars: [{ name: 'count', value: String(arrows.length) }], ...o })
  S({ line: [3, 4], speaker: 'K', say: T('气球按右端排好（每行一个）。先结束的先处理。', 'Balloons are sorted by right end, one per row. The one ending first goes first.') })
  let arrow = -Infinity
  P.forEach(([a, b], r) => {
    cur = r
    if (a > arrow) {
      arrow = b
      arrows.push(b)
      burst.add(r)
      S({ line: [6, 7, 8], speaker: 'K', say: T(`气球 [${a},${b}] 够不着上一支箭，新射一支，射在它的右端 ${b}。`, `Balloon [${a},${b}] is beyond the last arrow, so shoot a new one at its right end ${b}.`) })
    } else {
      burst.add(r)
      S({ line: [5, 6], speaker: 'K', mood: 'happy', say: T(`气球 [${a},${b}] 的左端 ${a} 不超过 ${arrow}，上一支箭已经顺带射中。`, `Balloon [${a},${b}] starts at ${a}, not past ${arrow}: the last arrow already hits it.`) })
    }
  })
  cur = -1
  S({ line: 9, speaker: 'K', mood: 'happy', say: T(`一共射了 ${arrows.length} 支。答案 = ${arrows.length}。`, `${arrows.length} arrows in total. Answer = ${arrows.length}.`) })
  return steps
}
