// Leetcode 986 · 区间列表的交集
// 故事：两个人的空闲时间表：比一比当前这两段有没有重叠，谁先结束就翻谁的下一页。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def intervalIntersection(self, firstList: List[List[int]], secondList: List[List[int]]) -> List[List[int]]:
        i = j = 0
        ans = []
        while i < len(firstList) and j < len(secondList):
            lo = max(firstList[i][0], secondList[j][0])
            hi = min(firstList[i][1], secondList[j][1])
            if lo <= hi:
                ans.append([lo, hi])
            if firstList[i][1] < secondList[j][1]:
                i += 1
            else:
                j += 1
        return ans
`

const parse = (v) => (Array.isArray(v) ? v : String(v ?? '').split(/[;；]/).map((r) => (r.match(/\d+/g) || []).map(Number)).filter((r) => r.length))
const ok = (a) => a.length <= 6 && a.every((p, k) => p.length === 2 && p[0] <= p[1] && (!k || a[k - 1][1] < p[0]))

export function trace({ firstList = [], secondList = [] } = {}) {
  const A = parse(firstList)
  const B = parse(secondList)
  if (!ok(A) || !ok(B)) return only([], T('区间写成 0,2;5,10，每个列表最多 6 段，按顺序且互不相交。', 'Write intervals like 0,2;5,10: at most 6 per list, sorted and disjoint.'))
  const { steps, snap } = makeRecorder([])
  const ans = []
  const n = Math.max(A.length, B.length, 1)
  const cols = Array.from({ length: n }, (_, k) => k)
  const S = (i, j, o) => snap({
    cells: [],
    table: { cols, rows: [['A', A, i], ['B', B, j]].map(([label, list, p]) => ({ label, cells: cols.map((k) => (list[k] ? `${list[k][0]}-${list[k][1]}` : '-')), marks: Object.fromEntries(cols.filter((k) => k <= p && list[k]).map((k) => [k, k === p ? 'probe' : 'drop'])) })) },
    vars: [{ name: 'ans', value: JSON.stringify(ans) }],
    ...o,
  })
  let i = 0
  let j = 0
  S(i, j, { line: [3, 4], speaker: 'K', say: T('两张表都已经按时间排好。i、j 指着各自当前的那一段。', 'Both schedules are sorted. i and j point at the current slot of each.') })
  while (i < A.length && j < B.length) {
    const lo = Math.max(A[i][0], B[j][0])
    const hi = Math.min(A[i][1], B[j][1])
    const hit = lo <= hi
    if (hit) ans.push([lo, hi])
    const first = A[i][1] < B[j][1]
    S(i, j, { line: hit ? [6, 7, 8, 9] : [6, 7, 8], speaker: 'K', mood: hit ? 'happy' : 'calm', say: T(`${A[i].join('-')} 和 ${B[j].join('-')}：${hit ? `重叠部分是 ${lo}-${hi}，记下。` : '没有重叠。'}${first ? 'A' : 'B'} 这一段先结束，翻到它的下一段。`, `${A[i].join('-')} and ${B[j].join('-')}: ${hit ? `they overlap at ${lo}-${hi}; record it.` : 'no overlap.'} The ${first ? 'A' : 'B'} slot ends first, so move to its next one.`) })
    if (first) i++
    else j++
  }
  const out = JSON.stringify(ans)
  S(i, j, { line: 14, speaker: 'K', mood: 'happy', say: T(`有一张表翻完了，不会再有交集。答案 = ${out}。`, `One schedule is used up, so no more overlaps. Answer = ${out}.`) })
  return steps
}
