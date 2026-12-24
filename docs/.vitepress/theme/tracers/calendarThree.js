// Leetcode 732 · 我的日程安排表 III
// 故事：订会议室：开始时间记 +1，结束时间记 -1，一路累加看最挤的时候有几场。
import { makeRecorder, only } from './_kit.js'
import { parseOps } from './_ops.js'
import { finalSay } from './_design.js'
import { T } from './_lang.js'

export const code = `class MyCalendarThree:
    def __init__(self):
        self.diff = {}

    def book(self, startTime: int, endTime: int) -> int:
        self.diff[startTime] = self.diff.get(startTime, 0) + 1
        self.diff[endTime] = self.diff.get(endTime, 0) - 1
        best = cur = 0
        for t in sorted(self.diff):
            cur += self.diff[t]
            best = max(best, cur)
        return best
`

export function trace({ ops = [] } = {}) {
  const Q = parseOps(ops, { b: 'book' })
  if (!Q.length || Q.length > 6 || Q.some(([f, a, b]) => f !== 'book' || !(a >= 0 && b > a))) return only([], T('写成 b开始,结束（最多 6 个，开始要小于结束），如 b10,20;b15,25。', 'Write bstart,end (at most 6, start before end), e.g. b10,20;b15,25.'))
  const { steps, snap } = makeRecorder([])
  const diff = new Map()
  const got = []
  const table = (keys, upto, hot) => {
    let cur = 0
    const sum = keys.map((k, i) => { cur += diff.get(k); return i <= upto ? String(cur) : '' })
    const marks = Object.fromEntries(keys.map((k, i) => [i, hot.includes(k) ? 'probe' : null]).filter((e) => e[1]))
    return { cols: keys.map((_, i) => i), rows: [{ label: T('时刻', 'time'), cells: keys.map(String), marks }, { label: 'diff', cells: keys.map((k) => (diff.get(k) > 0 ? '+' : '') + diff.get(k)), marks }, { label: T('场数', 'count'), cells: sum, marks: {} }] }
  }
  snap({ cells: [], line: [3], speaker: 'K', say: T('用一个字典记差分：某时刻开始几场、结束几场。', 'Keep a difference map: how many meetings start or end at each time.') })
  for (const [, a, b] of Q) {
    diff.set(a, (diff.get(a) || 0) + 1)
    diff.set(b, (diff.get(b) || 0) - 1)
    const keys = [...diff.keys()].sort((x, y) => x - y)
    snap({ cells: [], table: table(keys, -1, [a, b]), line: [6, 7], speaker: 'K', say: T(`订 [${a}, ${b})：${a} 处 +1，${b} 处 -1。`, `Book [${a}, ${b}): +1 at ${a} and -1 at ${b}.`) })
    let cur = 0
    let best = 0
    for (const k of keys) { cur += diff.get(k); best = Math.max(best, cur) }
    got.push(best)
    snap({ cells: [], table: table(keys, keys.length, []), line: [8, 9, 10, 11, 12], speaker: 'K', mood: 'happy', say: T(`按时间累加，最挤时有 ${best} 场。`, `Running total over time: at most ${best} overlap.`) })
  }
  snap({ cells: [], table: table([...diff.keys()].sort((x, y) => x - y), Infinity, []), line: 12, speaker: 'K', mood: 'happy', say: finalSay(got) })
  return steps
}
