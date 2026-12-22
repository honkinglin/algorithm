// (English narration)
// Leetcode 1128 · Number of Equivalent Domino Pairs
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def numEquivDominoPairs(self, dominoes: List[List[int]]) -> int:
        cache = {}
        count = 0
        for a, b in dominoes:
            key = (min(a, b), max(a, b))
            if key in cache:
                count += cache[key]
                cache[key] += 1
            else:
                cache[key] = 1
        return count
`

export function trace({ dominoes = [] } = {}) {
  const d = Array.isArray(dominoes)
    ? dominoes
    : String(dominoes).split(',').map((x) => x.trim()).filter(Boolean).map((x) => x.split('-').map(Number))
  if (!d.length || d.some((p) => p.length !== 2 || p.some((v) => Number.isNaN(v)))) return only([], 'Please enter dominoes like 1-2,2-1,3-4 (comma separated).')
  const cells = d.map(([a, b]) => `${a}|${b}`)
  const { steps, snap } = makeRecorder(cells)
  const cache = new Map()
  let count = 0
  const book = () => [...cache].map(([k, v]) => `${k}×${v}`)
  const S = ({ i = null, ...o }) =>
    snap({ right: i, vars: [{ name: 'ledger cache', kind: 'set', value: book() }, { name: 'count', value: count }], ...o })

  S({ line: [3, 4], say: 'Setup: the ledger cache records how many dominoes of each kind (label) have appeared. Label = (smaller number, larger number), so [1,2] and [2,1] are the same kind.' })

  const marks = {}
  d.forEach(([a, b], i) => {
    const key = `${Math.min(a, b)},${Math.max(a, b)}`
    const n = cache.get(key) ?? 0
    const same = {}
    if (n) d.slice(0, i).forEach(([x, y], j) => { if (`${Math.min(x, y)},${Math.max(x, y)}` === key) same[j] = 'add' })
    count += n
    cache.set(key, n + 1)
    S({
      i, line: n ? [5, 6, 7, 8, 9] : [5, 6, 7, 11], marks: { ...marks, ...same, [i]: 'probe' }, speaker: 'R', mood: n ? 'happy' : 'calm', moodR: n ? 'happy' : 'calm',
      say: n
        ? `Domino ${i} is [${a},${b}], label (${key}). The ledger already holds ${n} of the same kind, and it pairs with each: count += ${n}, total ${count}. The ledger entry becomes ${n + 1}.`
        : `Domino ${i} is [${a},${b}], label (${key}). Not seen before, so no pair. Record 1 in the ledger.`,
    })
    marks[i] = 'drop'
  })

  S({ line: 12, marks, say: `All seen. Answer = ${count}.` })
  return steps
}
