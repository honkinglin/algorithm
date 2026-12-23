// (English narration)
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
  if (!piles.length) return only([], 'Enter the number of bananas in each pile, e.g. 3,6,7,11.')
  if (piles.length > 6 || piles.some((p) => !(p >= 1 && p <= 30))) return only([], 'At most 6 piles, each with 1 to 30 bananas.')
  if (!(h >= piles.length)) return only([], `h must be at least the number of piles, ${piles.length} (only one pile per hour).`)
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
    say: `Setup: finish ${piles.length} piles of bananas (${piles.join(', ')}) within ${h} hours. The cells below are candidate speeds 1 to ${M} (no need to exceed the biggest pile ${M}). L is at 1, R at ${M}; assume ${M} is surely fast enough.`,
  })
  while (left <= right) {
    const k = Math.floor((left + right) / 2)
    const hours = piles.map((p) => Math.ceil(p / k))
    const total = hours.reduce((a, b) => a + b, 0)
    const v0 = view(M, left - 1, right - 1, k - 1)
    v0.marks[k - 1] = 'probe'
    if (res <= M && res >= 1) v0.marks[res - 1] = v0.marks[res - 1] === 'probe' ? 'probe' : 'add'
    const calc = `Hours per pile: ${hours.join(' + ')} = ${total}`
    if (total <= h) {
      S({
        line: [5, 6, 7, 8, 9, 10, 11, 12], mid: k - 1, k, total, marks: v0.marks, speaker: 'R',
        say: `Guess speed ${k}: ${calc}, ${total} ≤ ${h}, in time! Record res = ${k} and try slower: right = ${k - 1}.`,
      })
      res = k
      right = k - 1
    } else {
      S({
        line: [5, 6, 7, 8, 9, 10, 13, 14], mid: k - 1, k, total, marks: v0.marks, speaker: 'L',
        say: `Guess speed ${k}: ${calc}, ${total} > ${h}, too slow. Eat faster: left = ${k + 1}.`,
      })
      left = k + 1
    }
  }
  S({ line: 15, marks: { [res - 1]: 'add' }, window: null, speaker: 'N', mood: 'happy', say: `The range is empty: the recorded slowest feasible speed is the result. Answer = ${res}.` })
  return steps
}
