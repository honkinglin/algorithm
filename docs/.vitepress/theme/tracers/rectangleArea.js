// Leetcode 850 · 矩形面积 II
// 故事：把地图按所有左右边界竖着切开，每一条里只要量被盖住的高度。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def rectangleArea(self, rectangles: List[List[int]]) -> int:
        xs = sorted({x for r in rectangles for x in (r[0], r[2])})
        area = 0
        for a, b in zip(xs, xs[1:]):
            covered, top = 0, 0
            for y1, y2 in sorted((r[1], r[3]) for r in rectangles if r[0] <= a and r[2] >= b):
                if y2 > top:
                    covered += y2 - max(y1, top)
                    top = y2
            area += covered * (b - a)
        return area % (10**9 + 7)
`

export function trace({ rectangles = [] } = {}) {
  const R = (Array.isArray(rectangles) ? rectangles : String(rectangles).split(/[;；]/).filter((s) => s.trim()).map((s) => (s.match(/\d+/g) || []).map(Number)))
  if (!R.length || R.length > 5 || R.some((r) => r.length !== 4 || !(r[0] >= 0 && r[1] >= 0 && r[2] > r[0] && r[3] > r[1] && Math.max(...r) <= 1000))) return only([], T('每个矩形写成 x1,y1,x2,y2（分号分开，最多 5 个，坐标 0 到 1000）。', 'Write each rectangle as x1,y1,x2,y2 (semicolon separated, at most 5, coordinates 0 to 1000).'))
  const { steps, snap } = makeRecorder([])
  const xs = [...new Set(R.flatMap((r) => [r[0], r[2]]))].sort((a, b) => a - b)
  const done = []
  let area = 0
  const table = (cur) => ({ cols: xs.slice(1).map((_, i) => i), rows: [[T('左', 'left'), xs.slice(0, -1)], [T('右', 'right'), xs.slice(1)], [T('高', 'height'), xs.slice(1).map((_, i) => done[i] ?? '')]].map(([label, a]) => ({ label, cells: a.map(String), marks: cur === null ? {} : { [cur]: 'probe' } })) })
  snap({ cells: [], table: table(null), vars: [{ name: 'area', value: 0 }], line: [3, 4], speaker: 'K', say: T('用所有 x 边界把平面切成竖条，条里的覆盖情况不变。', 'Cut the plane into vertical strips at every x edge; coverage is constant inside a strip.') })
  xs.slice(0, -1).forEach((a, i) => {
    const b = xs[i + 1]
    const ys = R.filter((r) => r[0] <= a && r[2] >= b).map((r) => [r[1], r[3]]).sort((p, q) => p[0] - q[0] || p[1] - q[1])
    let covered = 0
    let top = 0
    for (const [y1, y2] of ys) if (y2 > top) { covered += y2 - Math.max(y1, top); top = y2 }
    done[i] = covered
    area += covered * (b - a)
    snap({ cells: [], table: table(i), vars: [{ name: 'area', value: area }], line: [6, 7, 8, 9, 10, 11], speaker: 'K', say: ys.length ? T(`条 [${a}, ${b}] 里的区间 ${ys.map((p) => `[${p}]`).join(' ')} 合并后高 ${covered}，面积 ${covered} × ${b - a}。`, `Strip [${a}, ${b}]: intervals ${ys.map((p) => `[${p}]`).join(' ')} merge to height ${covered}, adding ${covered} × ${b - a}.`) : T(`条 [${a}, ${b}] 没有矩形盖着。`, `Strip [${a}, ${b}] has no rectangle.`) })
  })
  const out = area % 1000000007
  snap({ cells: [], table: table(null), vars: [{ name: 'area', value: area }], line: 12, speaker: 'K', mood: 'happy', say: T(`所有竖条加起来。答案 = ${out}。`, `Sum of all strips. Answer = ${out}.`) })
  return steps
}
