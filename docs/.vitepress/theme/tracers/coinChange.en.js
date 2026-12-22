// (English narration)
// Leetcode 322 · Coin Change
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def coinChange(self, coins: List[int], amount: int) -> int:
        f = [inf] * (amount + 1)
        f[0] = 0
        for c in range(1, amount + 1):
            for x in coins:
                if c >= x:
                    f[c] = min(f[c], f[c - x] + 1)
        return f[amount] if f[amount] < inf else -1
`

export function trace({ coins = [], amount = 0 } = {}) {
  const cs = [...new Set(coins)].filter((x) => x > 0)
  if (!cs.length) return only([], 'Please enter at least one coin with a value above 0.')
  if (!Number.isInteger(amount) || amount < 0) return only([], 'amount must be at least 0.')
  if (amount > 14) return only([], 'amount is at most 14.')
  const INF = Infinity
  const f = Array(amount + 1).fill('')
  f[0] = 0
  const show = () => f.map((v) => (v === INF ? '∞' : v))
  const { steps, snap } = makeRecorder([])
  const T = (marks, notes) => ({ cols: Array.from({ length: amount + 1 }, (_, i) => i), rows: [{ label: 'f', cells: show(), marks, notes }] })
  const done = { 0: 'add' }
  snap({ cells: [], table: T(done, {}), vars: [{ name: 'coins', value: cs.join(',') }], line: [3, 4], speaker: 'K', say: `f[c] means “the fewest coins that make the amount c”. Making 0 needs no coin: f[0] = 0. Treat the others as “impossible” (∞) for now and compute them one cell at a time.` })
  for (let c = 1; c <= amount; c++) {
    let best = INF
    const parts = []
    const marks = { ...done, [c]: 'probe' }
    const notes = {}
    for (const x of cs) {
      if (c < x) { parts.push(`coin ${x} is too big`); continue }
      const prev = f[c - x]
      marks[c - x] = 'warn'
      if (prev === INF) { parts.push(`coin ${x}: f[${c - x}] is impossible`); notes[c - x] = 'none'; continue }
      parts.push(`coin ${x}: f[${c - x}] + 1 = ${prev + 1}`)
      notes[c - x] = `+1(coin ${x})`
      best = Math.min(best, prev + 1)
    }
    f[c] = best
    snap({ cells: [], table: T(marks, notes), vars: [{ name: 'c', value: c }], line: [5, 6, 7, 8], speaker: 'K', mood: best === INF ? 'surprised' : 'happy', say: `Amount ${c}: ${parts.join('; ')}. ${best === INF ? 'No coin works, so f[' + c + '] stays ∞.' : `Take the fewest: f[${c}] = ${best}.`}` })
    done[c] = best === INF ? 'drop' : 'add'
  }
  const r = f[amount] === INF ? -1 : f[amount]
  snap({ cells: [], table: T({ ...done, [amount]: r === -1 ? 'conflict' : 'add' }, {}), vars: [], line: [9], speaker: 'K', mood: r === -1 ? 'surprised' : 'happy', say: r === -1 ? `f[${amount}] is still ∞, so it cannot be made. Answer = -1.` : `f[${amount}] = ${r}, which is the answer. Answer = ${r}.` })
  return steps
}
