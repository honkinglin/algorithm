// Leetcode 1229 · 安排会议日程
// 故事：两个人约会议：看当前两段空闲时间的重叠够不够长，不够就让先结束的人换下一段。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def minAvailableDuration(self, slots1: List[List[int]], slots2: List[List[int]], duration: int) -> List[int]:
        slots1.sort()
        slots2.sort()
        i = j = 0
        while i < len(slots1) and j < len(slots2):
            lo = max(slots1[i][0], slots2[j][0])
            hi = min(slots1[i][1], slots2[j][1])
            if hi - lo >= duration:
                return [lo, lo + duration]
            if slots1[i][1] < slots2[j][1]:
                i += 1
            else:
                j += 1
        return []
`

const parse = (v) => (Array.isArray(v) ? v : String(v ?? '').split(/[;；]/).map((r) => (r.match(/\d+/g) || []).map(Number)).filter((r) => r.length)).map((p) => [...p]).sort((a, b) => a[0] - b[0])
const ok = (a) => a.length <= 6 && a.every((p, k) => p.length === 2 && p[0] < p[1] && (!k || a[k - 1][1] < p[0]))

export function trace({ slots1 = [], slots2 = [], duration = 1 } = {}) {
  const A = parse(slots1)
  const B = parse(slots2)
  if (!ok(A) || !ok(B) || duration < 1) return only([], T('时间段写成 10,50;60,120，同一个人的时间段不能重叠，最多 6 段；duration 至少是 1。', 'Write slots like 10,50;60,120; one person\'s slots cannot overlap (at most 6), and duration is at least 1.'))
  const { steps, snap } = makeRecorder([])
  const n = Math.max(A.length, B.length, 1)
  const cols = Array.from({ length: n }, (_, k) => k)
  let i = 0
  let j = 0
  const S = (o) => snap({
    cells: [],
    table: { cols, rows: [['A', A, i], ['B', B, j]].map(([label, list, p]) => ({ label, cells: cols.map((k) => (list[k] ? `${list[k][0]}-${list[k][1]}` : '-')), marks: Object.fromEntries(cols.filter((k) => k <= p && list[k]).map((k) => [k, k === p ? 'probe' : 'drop'])) })) },
    vars: [{ name: 'duration', value: duration }],
    ...o,
  })
  S({ line: [3, 4, 5], speaker: 'K', say: T(`先把两个人的空闲时间按开始时间排好，要找一段长度至少 ${duration} 的公共时间，越早越好。`, `Sort both schedules by start. We want the earliest shared time of length at least ${duration}.`) })
  while (i < A.length && j < B.length) {
    const lo = Math.max(A[i][0], B[j][0])
    const hi = Math.min(A[i][1], B[j][1])
    const len = Math.max(0, hi - lo)
    if (hi - lo >= duration) {
      const out = JSON.stringify([lo, lo + duration])
      S({ line: [7, 8, 9, 10], speaker: 'K', mood: 'happy', say: T(`${A[i].join('-')} 和 ${B[j].join('-')} 重叠 ${len}，够开会了。答案 = ${out}。`, `${A[i].join('-')} and ${B[j].join('-')} overlap by ${len}, which is enough. Answer = ${out}.`) })
      return steps
    }
    const first = A[i][1] < B[j][1]
    S({ line: [7, 8, 9, 11], speaker: 'K', say: T(`${A[i].join('-')} 和 ${B[j].join('-')} 只重叠 ${len}，不够。${first ? 'A' : 'B'} 先结束，换下一段。`, `${A[i].join('-')} and ${B[j].join('-')} overlap by only ${len}. ${first ? 'A' : 'B'} ends first, so take its next slot.`) })
    if (first) i++
    else j++
  }
  S({ line: 15, speaker: 'K', mood: 'surprised', say: T('有一个人的时间段用完了，约不上。答案 = []。', 'One person has no slots left, so no meeting fits. Answer = [].') })
  return steps
}
