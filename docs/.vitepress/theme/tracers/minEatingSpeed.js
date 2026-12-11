// Leetcode 875 · 爱吃香蕉的珂珂
// 故事：二分的不是数组，而是「答案」——吃香蕉的速度。速度越快，用的时间越短（单调），
// 所以可以猜一个速度，算一算够不够快，再决定往快猜还是往慢猜。
import { makeRecorder, only } from './_kit.js'
import { view } from './_bs.js'

export const code = `class Solution:
    def minEatingSpeed(self, piles: List[int], h: int) -> int:
        left, right = 1, max(piles)
        res = right
        while left <= right:
            k = (left + right) // 2
            total = 0
            for p in piles:
                total += (p + k - 1) // k
            if total <= h:
                res = k
                right = k - 1
            else:
                left = k + 1
        return res
`

export function trace({ piles = [], h = 0 } = {}) {
  if (!piles.length) return only([], '请输入每堆香蕉的数量，例如 3,6,7,11。')
  if (piles.length > 6 || piles.some((p) => !(p >= 1 && p <= 30))) return only([], '最多 6 堆，每堆 1 到 30 根。')
  if (!(h >= piles.length)) return only([], `h 至少要等于堆数 ${piles.length}（一小时只能吃一堆）。`)
  const M = Math.max(...piles)
  const cells = Array.from({ length: M }, (_, i) => String(i + 1)) // 候选速度 1..M
  const { steps, snap } = makeRecorder(cells)
  let left = 1
  let right = M
  let res = M
  const V = (k = null, total = null) => [{ name: 'h', value: h }, { name: 'left', value: left }, { name: 'right', value: right }, { name: 'res', value: res }, ...(k !== null ? [{ name: 'k', value: k }, { name: 'total', value: total }] : [])]
  const S = (o) => snap({ ...view(M, left - 1, right - 1, o.mid ?? null), vars: V(o.k ?? null, o.total ?? null), ...o })

  S({
    line: [3, 4], speaker: 'N',
    say: `准备：${h} 小时内吃完 ${piles.length} 堆香蕉（${piles.join('、')}）。下面的格子是「候选速度」1 到 ${M}（再快也不用超过最大一堆 ${M}）。小L在 1，小R在 ${M}，先假设 ${M} 一定够快。`,
  })
  while (left <= right) {
    const k = Math.floor((left + right) / 2)
    const hours = piles.map((p) => Math.ceil(p / k))
    const total = hours.reduce((a, b) => a + b, 0)
    const v0 = view(M, left - 1, right - 1, k - 1)
    v0.marks[k - 1] = 'probe'
    if (res <= M && res >= 1) v0.marks[res - 1] = v0.marks[res - 1] === 'probe' ? 'probe' : 'add'
    const calc = `每堆要 ${hours.join(' + ')} = ${total} 小时`
    if (total <= h) {
      S({
        line: [5, 6, 7, 8, 9, 10, 11, 12], mid: k - 1, k, total, marks: v0.marks, speaker: 'R',
        say: `猜速度 ${k}：${calc}，${total} ≤ ${h}，来得及！先记下 res = ${k}，再试试更慢的：right = ${k - 1}。`,
      })
      res = k
      right = k - 1
    } else {
      S({
        line: [5, 6, 7, 8, 9, 10, 13, 14], mid: k - 1, k, total, marks: v0.marks, speaker: 'L',
        say: `猜速度 ${k}：${calc}，${total} > ${h}，来不及。吃得太慢了，要加快：left = ${k + 1}。`,
      })
      left = k + 1
    }
  }
  S({ line: 15, marks: { [res - 1]: 'add' }, window: null, speaker: 'N', mood: 'happy', say: `区间空了：记下来的最慢可行速度就是答案。答案 = ${res}。` })
  return steps
}
