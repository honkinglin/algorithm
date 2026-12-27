// Leetcode 435 · 无重叠区间
// 故事：会议室只有一间，优先留下结束最早的会，撞上的就取消。
import { makeRecorder, only } from './_kit.js'
import { toGrid } from './_cells.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def eraseOverlapIntervals(self, intervals: List[List[int]]) -> int:
        intervals.sort(key=lambda x: x[1])
        end = -inf
        removed = 0
        for l, r in intervals:
            if l >= end:
                end = r
            else:
                removed += 1
        return removed
`

export function trace({ intervals = '' } = {}) {
  const a = toGrid(intervals)
  if (!a.length || a.length > 7 || a.some((x) => x.length !== 2 || x[0] >= x[1])) return only([], T('请输入 1 到 7 个区间，如 1,2;2,3（起点小于终点）。', 'Enter 1 to 7 intervals such as 1,2;2,3 (start below end).'))
  a.sort((x, y) => x[1] - y[1])
  const cells = a.map(([l, r]) => `[${l},${r}]`)
  const { steps, snap } = makeRecorder(cells)
  let end = -Infinity
  let removed = 0
  const marks = {}
  const S = (o) => snap({ cells, vars: [{ name: 'end', value: end === -Infinity ? '-∞' : end }, { name: 'removed', value: removed }], ...o, marks: { ...marks, ...o.marks } })
  S({ line: 3, speaker: 'K', say: T('先按结束时间从早到晚排好。', 'First sort by end time, earliest first.') })
  a.forEach(([l, r], i) => {
    const prev = end === -Infinity ? '-∞' : end
    if (l >= end) {
      end = r
      marks[i] = 'add'
      S({ line: [7, 8], speaker: 'K', mood: 'happy', say: T(`[${l},${r}] 的起点 ${l} 不早于 ${prev}，保留，end = ${r}。`, `[${l},${r}] starts at ${l}, not before ${prev}: keep it, end = ${r}.`) })
    } else {
      removed++
      marks[i] = 'drop'
      S({ line: [9, 10], speaker: 'K', say: T(`[${l},${r}] 在 ${prev} 之前就开始了，撞车，取消。`, `[${l},${r}] starts before ${prev}: it clashes, cancel it.`) })
    }
  })
  S({ line: 11, speaker: 'K', mood: 'happy', say: T(`最少要取消的个数。答案 = ${removed}。`, `The minimum number to remove. Answer = ${removed}.`) })
  return steps
}
