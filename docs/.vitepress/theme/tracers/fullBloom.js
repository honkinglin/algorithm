// Leetcode 2251 · 花期内花的数目
// 故事：某天看到几朵花 = 已经开了的 - 已经谢了的。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def fullBloomFlowers(self, flowers: List[List[int]], people: List[int]) -> List[int]:
        starts = sorted(s for s, _ in flowers)
        ends = sorted(e for _, e in flowers)
        return [bisect_right(starts, p) - bisect_left(ends, p) for p in people]
`

export function trace({ flowers = [], people = [] } = {}) {
  const F = Array.isArray(flowers) ? flowers : String(flowers).split(/[;；]/).filter((s) => s.trim()).map((s) => (s.match(/\d+/g) || []).map(Number))
  if (!F.length || F.length > 8 || !people.length || people.length > 8 || F.some((p) => p.length !== 2 || !(p[0] >= 1 && p[1] >= p[0]))) return only([], T('花期写成 开,谢（分号分开，最多 8 朵），people 最多 8 人。', 'Write each flower as start,end (semicolon separated, at most 8); at most 8 people.'))
  const starts = F.map((f) => f[0]).sort((a, b) => a - b)
  const ends = F.map((f) => f[1]).sort((a, b) => a - b)
  const { steps, snap } = makeRecorder([])
  const res = []
  const table = (a, b) => ({ cols: starts.map((_, i) => i), rows: [['starts', starts, (x, i) => i < a], ['ends', ends, (x, i) => i < b]].map(([label, arr, on]) => ({ label, cells: arr.map(String), marks: Object.fromEntries(arr.map((x, i) => [i, on(x, i) ? (label === 'starts' ? 'add' : 'conflict') : null]).filter((e) => e[1])) })) })
  snap({ cells: [], table: table(0, 0), line: [3, 4], speaker: 'K', say: T('开花时间和凋谢时间分开排序，不需要记住谁和谁是一对。', 'Sort bloom times and wilt times separately; which pairs with which does not matter.') })
  for (const p of people) {
    const a = starts.filter((s) => s <= p).length
    const b = ends.filter((e) => e < p).length
    res.push(a - b)
    snap({ cells: [...res], table: table(a, b), line: 5, speaker: 'K', say: T(`第 ${p} 天：开了 ${a} 朵，谢了 ${b} 朵，看到 ${a - b} 朵。`, `Day ${p}: ${a} bloomed and ${b} wilted, so ${a - b} are visible.`) })
  }
  snap({ cells: [...res], line: 5, speaker: 'K', mood: 'happy', say: T(`每个人都查完了。答案 = [${res.join(',')}]。`, `Everyone has an answer. Answer = [${res.join(',')}].`) })
  return steps
}
