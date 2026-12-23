// (English narration)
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
  if (!weights.length) return only(cells, 'Enter the weight of each package, e.g. 1,2,3,4,5.')
  if (weights.length > 10 || weights.some((w) => !(w >= 1 && w <= 20))) return only(cells, 'At most 10 packages, each weighing 1 to 20.')
  if (!(days >= 1 && days <= weights.length)) return only(cells, `days must be an integer from 1 to ${weights.length}.`)
  const { steps, snap } = makeRecorder(cells)
  let left = Math.max(...weights)
  let right = weights.reduce((a, b) => a + b, 0)
  let answer = right
  const V = (mid = null, used = null) => [{ name: 'days', value: days }, { name: 'left', value: left }, { name: 'right', value: right }, { name: 'answer', value: answer }, ...(mid !== null ? [{ name: 'mid', value: mid }, { name: 'day_count', value: used }] : [])]
  const S = (o) => snap({ vars: V(o.mid ?? null, o.used ?? null), ...o })

  S({
    line: [12, 13], speaker: 'N',
    say: `Setup: ship everything within ${days} days. The ship must at least carry the heaviest package (${left}) and at most everything in one day (${right}). The result lies between ${left} and ${right}: binary search on the capacity.`,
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
        say: `Guess capacity ${mid}, load in order: ${plan}, ${groups.length} day(s) ≤ ${days}, enough! Record answer = ${mid} and try a smaller one: right = ${mid - 1}.`,
      })
      answer = mid
      right = mid - 1
    } else {
      S({
        line: [14, 15, 16, 3, 4, 5, 6, 7, 8, 9, 10, 11, 19, 20], mid, used: groups.length, marks, speaker: 'L', mood: 'surprised', moodL: 'surprised',
        say: `Guess capacity ${mid}, load in order: ${plan}, ${groups.length} days > ${days}, too slow. The ship is too small, go bigger: left = ${mid + 1}.`,
      })
      left = mid + 1
    }
  }
  S({ line: 21, speaker: 'N', mood: 'happy', say: `The range is empty: the recorded smallest feasible capacity is the result. Answer = ${answer}.` })
  return steps
}
