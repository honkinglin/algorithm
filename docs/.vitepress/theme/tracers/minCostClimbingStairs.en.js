// (English narration)
// Leetcode 746 · Min Cost Climbing Stairs
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def minCostClimbingStairs(self, cost: List[int]) -> int:
        n = len(cost)
        dp = [0] * (n + 1)
        for i in range(2, n + 1):
            dp[i] = min(dp[i - 1] + cost[i - 1], dp[i - 2] + cost[i - 2])
        return dp[n]
`

export function trace({ cost = [] } = {}) {
  if (cost.length < 2) return only([], 'There must be at least 2 stairs (enter at least 2 numbers).')
  if (cost.length > 14) return only([], 'At most 14 stairs.')
  const n = cost.length
  const dp = Array(n + 1).fill('')
  dp[0] = 0
  dp[1] = 0
  const { steps, snap } = makeRecorder([])
  const T = (dm, cm, notes) => ({ cols: Array.from({ length: n + 1 }, (_, i) => (i === n ? 'top' : i)), rows: [{ label: 'cost', cells: [...cost, '—'], marks: { ...cm, [n]: 'drop' } }, { label: 'dp', cells: [...dp], marks: dm, notes }] })
  snap({ cells: [], table: T({ 0: 'add', 1: 'add' }, {}), vars: [], line: [3, 4], speaker: 'K', say: `dp[i] means “the minimum cost to stand on stair i”. We may start from stair 0 or stair 1 for free, so dp[0] = dp[1] = 0. The top is stair ${n} (the “—” in the upper row; it has no toll).` })
  const done = { 0: 'add', 1: 'add' }
  for (let i = 2; i <= n; i++) {
    const a = dp[i - 1] + cost[i - 1]
    const b = dp[i - 2] + cost[i - 2]
    dp[i] = Math.min(a, b)
    snap({ cells: [], table: T({ ...done, [i]: 'probe', [i - 1]: 'warn', [i - 2]: 'warn' }, { [i - 1]: 'warn', [i - 2]: 'warn' }, { [i]: a <= b ? '← 1 below' : '← 2 below' }), vars: [{ name: 'i', value: i }], line: [5, 6], speaker: 'K', mood: 'happy', say: `For stair ${i}: coming from stair ${i - 1} we pay that stair's toll: dp[${i - 1}] + cost[${i - 1}] = ${dp[i - 1]} + ${cost[i - 1]} = ${a}; coming from stair ${i - 2}: dp[${i - 2}] + cost[${i - 2}] = ${dp[i - 2]} + ${cost[i - 2]} = ${b}. Take the smaller: dp[${i}] = ${dp[i]}.` })
    done[i] = 'add'
  }
  snap({ cells: [], table: T({ ...done }, {}), vars: [], line: [7], speaker: 'K', mood: 'happy', say: `The top is stair ${n}, so dp[${n}] is the answer. Answer = ${dp[n]}.` })
  return steps
}
