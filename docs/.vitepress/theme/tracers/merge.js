// Leetcode 56 · 合并区间
// 故事：按开始时间排好队，一个个看：和手里这段重叠就把它拉长，不重叠就另起一段。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def merge(self, intervals: List[List[int]]) -> List[List[int]]:
        intervals.sort()
        ans = []
        for s, e in intervals:
            if ans and s <= ans[-1][1]:
                ans[-1][1] = max(ans[-1][1], e)
            else:
                ans.append([s, e])
        return ans
`

const parse = (v) => (Array.isArray(v) ? v : [...String(v).matchAll(/(\d+)\s*,\s*(\d+)/g)].map((m) => [Number(m[1]), Number(m[2])]))
const J = (x) => JSON.stringify(x)
const box = (a) => `[${a[0]},${a[1]}]`

export function trace({ intervals = [] } = {}) {
  const list = parse(intervals).map((x) => [...x])
  if (!list.length) return only([], T('请输入区间，例如 [1,3],[2,6]。', 'Enter intervals, for example [1,3],[2,6].'))
  if (list.length > 8) return only([], T('最多 8 个区间。', 'At most 8 intervals.'))
  if (list.some(([a, b]) => a > b)) return only([], T('每个区间要左端点 ≤ 右端点。', 'Each interval needs start ≤ end.'))
  const { steps, snap } = makeRecorder([])
  const ans = []
  const table = (marks = {}) => ({
    cols: false,
    rows: [
      { label: T('区间', 'intervals'), cells: list.map(box), marks },
      { label: 'ans', cells: ans.length ? ans.map(box) : [''], marks: ans.length ? { [ans.length - 1]: 'add' } : {} },
    ],
  })
  const S = (o) => snap({ cells: [], vars: [], ...o })
  S({ table: table(), line: 2, say: T('有些区间互相重叠，要把重叠的并成一段。乱着看很难，先排队。', 'Some intervals overlap and must be merged. Unordered they are hard to judge, so line them up first.') })
  list.sort((a, b) => a[0] - b[0] || a[1] - b[1])
  S({ table: table(), line: [3, 4], say: T('按左端点从小到大排好。之后能和「手里这段」重叠的，一定紧挨着出现。', 'Sorted by start. From now on anything overlapping the current segment shows up right next to it.') })
  const done = {}
  for (let i = 0; i < list.length; i++) {
    const [s, e] = list[i]
    const last = ans[ans.length - 1]
    if (last && s <= last[1]) {
      const before = box(last)
      const grow = e > last[1]
      last[1] = Math.max(last[1], e)
      S({ table: table({ ...done, [i]: 'probe' }), line: [5, 6, 7], speaker: 'K', mood: 'happy', say: grow ? T(`${box(list[i])} 的起点 ${s} 没超过 ${before} 的终点：重叠！右端拉长到 ${e}，变成 ${box(last)}。`, `${box(list[i])} starts at ${s}, not past the end of ${before}: they overlap. Stretch the end to ${e}, giving ${box(last)}.`) : T(`${box(list[i])} 整个落在 ${before} 里面，什么都不用改。`, `${box(list[i])} lies entirely inside ${before}, nothing changes.`) })
    } else {
      ans.push([s, e])
      S({ table: table({ ...done, [i]: 'probe' }), line: [5, 8, 9], speaker: 'K', say: last ? T(`${box(list[i])} 的起点 ${s} 在 ${box(last)} 的终点之后：断开了，另起一段。`, `${box(list[i])} starts at ${s}, after the end of ${box(last)}: there is a gap, start a new segment.`) : T(`第一个区间 ${box(list[i])}，直接放进 ans。`, `The first interval ${box(list[i])} goes straight into ans.`) })
    }
    done[i] = 'drop'
  }
  S({ table: table(done), line: 10, speaker: 'K', mood: 'happy', say: T(`全部看完，合并成 ${ans.length} 段。答案 = ${J(ans)}。`, `All done, merged into ${ans.length} segment${ans.length > 1 ? 's' : ''}. Answer = ${J(ans)}.`) })
  return steps
}
