// Leetcode 1854 · 人口最多的年份
// 故事：出生记 +1，去世记 -1，按年份累加，第一次达到最大值的那年就是答案。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def maximumPopulation(self, logs: List[List[int]]) -> int:
        diff = [0] * 101
        for birth, death in logs:
            diff[birth - 1950] += 1
            diff[death - 1950] -= 1
        best = year = cur = 0
        for i, d in enumerate(diff):
            cur += d
            if cur > best:
                best, year = cur, i
        return 1950 + year
`

export function trace({ logs = [] } = {}) {
  const L = Array.isArray(logs) ? logs : String(logs).split(/[;；]/).filter((s) => s.trim()).map((s) => (s.match(/\d+/g) || []).map(Number))
  if (!L.length || L.length > 8 || L.some((p) => p.length !== 2 || !(p[0] >= 1950 && p[1] > p[0] && p[1] <= 2050))) return only([], T('每人写成 出生,去世（1950 到 2050，分号分开，最多 8 人）。', 'Write each person as birth,death (1950 to 2050, semicolon separated, at most 8).'))
  const diff = new Map()
  for (const [b, d] of L) { diff.set(b, (diff.get(b) || 0) + 1); diff.set(d, (diff.get(d) || 0) - 1) }
  const years = [...diff.keys()].sort((a, b) => a - b)
  const { steps, snap } = makeRecorder([])
  const count = []
  const table = (i) => ({ cols: years.map((_, k) => k), rows: [[T('年份', 'year'), years], ['diff', years.map((y) => (diff.get(y) > 0 ? '+' : '') + diff.get(y))], [T('人数', 'alive'), years.map((_, k) => count[k] ?? '')]].map(([label, a]) => ({ label, cells: a.map(String), marks: i === null ? {} : { [i]: 'probe' } })) })
  let best = 0
  let year = 0
  let cur = 0
  const S = (i, o) => snap({ cells: [], table: table(i), vars: [{ name: 'best', value: best }, { name: 'year', value: year || '-' }], ...o })
  S(null, { line: [3, 4, 5, 6], speaker: 'K', say: T('只列出人数有变化的年份。去世那年不算活着，所以在那年 -1。', 'Only years where something changes are shown. The death year does not count, so subtract there.') })
  years.forEach((y, i) => {
    cur += diff.get(y)
    count[i] = cur
    const better = cur > best
    if (better) { best = cur; year = y }
    S(i, { line: better ? [9, 10, 11] : [9, 10], speaker: 'K', mood: better ? 'happy' : 'calm', say: better ? T(`${y} 年有 ${cur} 人，刷新纪录。`, `In ${y} there are ${cur}: a new record.`) : T(`${y} 年有 ${cur} 人，没有超过纪录。`, `In ${y} there are ${cur}, not above the record.`) })
  })
  S(years.indexOf(year), { line: 12, speaker: 'K', mood: 'happy', say: T(`最早达到最大人数的年份。答案 = ${year}。`, `The earliest year with the largest population. Answer = ${year}.`) })
  return steps
}
