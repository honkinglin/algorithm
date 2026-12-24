// Leetcode 57 · 插入区间
// 故事：会议室排期表里插一场新会：前面不相干的照抄，撞上的全部并进来，剩下的照抄。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def insert(self, intervals: List[List[int]], newInterval: List[int]) -> List[List[int]]:
        res = []
        s, e = newInterval
        i, n = 0, len(intervals)
        while i < n and intervals[i][1] < s:
            res.append(intervals[i])
            i += 1
        while i < n and intervals[i][0] <= e:
            s = min(s, intervals[i][0])
            e = max(e, intervals[i][1])
            i += 1
        res.append([s, e])
        return res + intervals[i:]
`

const parse = (v) => (Array.isArray(v) ? v : String(v ?? '').split(/[;；]/).map((r) => (r.match(/\d+/g) || []).map(Number)).filter((r) => r.length))
const J = JSON.stringify

export function trace({ intervals = [], newInterval = [] } = {}) {
  const a = parse(intervals)
  const bad = (p) => p.length !== 2 || p[0] > p[1]
  if (a.length > 8 || a.some(bad) || a.some((p, i) => i && a[i - 1][1] >= p[0])) return only([], T('intervals 要是最多 8 个、从小到大且互不重叠的区间，例如 1,3;6,9。', 'intervals must be at most 8 sorted, non-overlapping ranges such as 1,3;6,9.'))
  if (bad(newInterval)) return only([], T('newInterval 要写两个数，起点不大于终点。', 'newInterval needs two numbers with start not above end.'))
  const { steps, snap } = makeRecorder(a.map((p) => `${p[0]}-${p[1]}`))
  let [s, e] = newInterval
  const res = []
  let i = 0
  const S = (o) => snap({ pointers: i < a.length ? [{ name: 'i', index: i }] : [], vars: [{ name: T('新区间', 'new'), value: `[${s},${e}]` }, { name: 'res', value: J(res) }], ...o })
  S({ line: [3, 4, 5], speaker: 'K', say: T(`要插入 [${s},${e}]。已有区间分三段处理：在它前面的、和它重叠的、在它后面的。`, `Insert [${s},${e}]. The existing ranges fall in three groups: before it, overlapping it, and after it.`) })
  while (i < a.length && a[i][1] < s) {
    res.push(a[i])
    S({ marks: { [i]: 'add' }, line: [6, 7, 8], speaker: 'K', say: T(`[${a[i]}] 在新区间开始前就结束了，照抄。`, `[${a[i]}] ends before the new range starts: copy it.`) })
    i++
  }
  while (i < a.length && a[i][0] <= e) {
    const [x, y] = a[i]
    s = Math.min(s, x)
    e = Math.max(e, y)
    S({ marks: { [i]: 'warn' }, line: [9, 10, 11, 12], speaker: 'K', mood: 'surprised', say: T(`[${x},${y}] 和新区间重叠，并进来，变成 [${s},${e}]。`, `[${x},${y}] overlaps: merge it, giving [${s},${e}].`) })
    i++
  }
  res.push([s, e])
  S({ line: 13, speaker: 'K', say: T(`重叠的都并完了，放入 [${s},${e}]。`, `No more overlaps: add [${s},${e}].`) })
  const out = [...res, ...a.slice(i)]
  S({ marks: Object.fromEntries(a.map((_, k) => [k, k >= i ? 'add' : 'drop'])), line: 14, speaker: 'K', mood: 'happy', say: T(`后面的区间原样接上。答案 = ${J(out)}。`, `Append the remaining ranges as they are. Answer = ${J(out)}.`) })
  return steps
}
