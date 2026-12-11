// Leetcode 1011 · 在 D 天内送达包裹的能力
// 故事：二分的是「船的载重」。载重越大，需要的天数越少（单调）。
// 猜一个载重，按顺序装船模拟一遍：用的天数 ≤ days 就够用，再试更小的。
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def shipWithinDays(self, weights: List[int], days: int) -> int:
        def can_ship(capacity):
            day_count = 1
            load = 0
            for w in weights:
                if load + w > capacity:
                    day_count += 1
                    load = 0
                load += w
            return day_count <= days
        left, right = max(weights), sum(weights)
        answer = right
        while left <= right:
            mid = (left + right) // 2
            if can_ship(mid):
                answer = mid
                right = mid - 1
            else:
                left = mid + 1
        return answer
`

// 按载重 cap 顺序装船，返回每一天装了哪些下标
export function pack(weights, cap) {
  const groups = [[]]
  let load = 0
  weights.forEach((w, i) => {
    if (load + w > cap) {
      groups.push([])
      load = 0
    }
    load += w
    groups.at(-1).push(i)
  })
  return groups
}

export function trace({ weights = [], days = 1 } = {}) {
  const cells = weights.map(String)
  if (!weights.length) return only(cells, '请输入每个包裹的重量，例如 1,2,3,4,5。')
  if (weights.length > 10 || weights.some((w) => !(w >= 1 && w <= 20))) return only(cells, '最多 10 个包裹，每个重量 1 到 20。')
  if (!(days >= 1 && days <= weights.length)) return only(cells, `days 请填 1 到 ${weights.length} 之间的整数。`)
  const { steps, snap } = makeRecorder(cells)
  let left = Math.max(...weights)
  let right = weights.reduce((a, b) => a + b, 0)
  let answer = right
  const V = (mid = null, used = null) => [{ name: 'days', value: days }, { name: 'left', value: left }, { name: 'right', value: right }, { name: 'answer', value: answer }, ...(mid !== null ? [{ name: 'mid', value: mid }, { name: 'day_count', value: used }] : [])]
  const S = (o) => snap({ vars: V(o.mid ?? null, o.used ?? null), ...o })

  S({
    line: [12, 13], speaker: 'N',
    say: `准备：要在 ${days} 天内运完。船至少要装得下最重的包裹（${left}），最多一天全装完（${right}）。答案就在 ${left} 到 ${right} 之间，对「载重」做二分。`,
  })
  while (left <= right) {
    const mid = Math.floor((left + right) / 2)
    const groups = pack(weights, mid)
    const marks = {}
    groups.forEach((g, d) => g.forEach((i) => (marks[i] = d % 2 ? 'ext' : 'probe')))
    const plan = groups.map((g) => g.map((i) => weights[i]).join('+')).join(' | ')
    const ok = groups.length <= days
    if (ok) {
      S({
        line: [14, 15, 16, 3, 4, 5, 6, 7, 8, 9, 10, 11, 17, 18], mid, used: groups.length, marks, speaker: 'R',
        say: `猜载重 ${mid}，按顺序装：${plan}，共 ${groups.length} 天 ≤ ${days}，够用！记下 answer = ${mid}，再试更小的载重：right = ${mid - 1}。`,
      })
      answer = mid
      right = mid - 1
    } else {
      S({
        line: [14, 15, 16, 3, 4, 5, 6, 7, 8, 9, 10, 11, 19, 20], mid, used: groups.length, marks, speaker: 'L', mood: 'surprised', moodL: 'surprised',
        say: `猜载重 ${mid}，按顺序装：${plan}，共 ${groups.length} 天 > ${days}，来不及。船太小了，换大一点：left = ${mid + 1}。`,
      })
      left = mid + 1
    }
  }
  S({ line: 21, speaker: 'N', mood: 'happy', say: `区间空了：记下来的最小可行载重就是答案。答案 = ${answer}。` })
  return steps
}
