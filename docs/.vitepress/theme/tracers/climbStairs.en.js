// (English narration)
// Leetcode 70 · Climbing Stairs
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def climbStairs(self, n: int) -> int:
        if n <= 2:
            return n
        dp = [0] * (n + 1)
        dp[1] = 1
        dp[2] = 2
        for i in range(3, n + 1):
            dp[i] = dp[i - 1] + dp[i - 2]
        return dp[n]
`

export function trace({ n = 0 } = {}) {
  if (!Number.isInteger(n) || n < 1) return only([], 'The number of steps n must be at least 1.')
  if (n > 20) return only([], 'n is at most 20 (a bigger table would not fit).')
  const { steps, snap } = makeRecorder([])
  if (n <= 2) {
    const cells = ['', ...Array.from({ length: n }, (_, i) => i + 1)]
    snap({ cells: [], table: { rows: [{ label: 'dp[i]', cells, marks: { [n]: 'add' } }] }, vars: [{ name: 'n', value: n }], line: [3, 4], speaker: 'K', mood: 'happy', say: n === 1 ? 'Only 1 stair: there is just one way, take 1 step. Answer = 1.' : 'Only 2 stairs: 1+1, or one 2-step, so two ways. Answer = 2.' })
    return steps
  }
  const dp = Array(n + 1).fill('')
  const T = (marks, notes) => ({ rows: [{ label: 'dp[i]', cells: [...dp], marks, notes }] })
  dp[0] = 0
  dp[1] = 1
  dp[2] = 2
  const base = { 0: 'drop', 1: 'add', 2: 'add' }
  snap({ cells: [], table: T(base), vars: [{ name: 'n', value: n }], line: [5, 6, 7], speaker: 'K', say: 'dp[i] means “how many ways are there to climb to stair i”. Fill the smallest cases first: stair 1 has 1 way, stair 2 has 2 (1+1 or 2). dp[0] is unused.' })
  const done = { ...base }
  for (let i = 3; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2]
    snap({ cells: [], table: T({ ...done, [i]: 'probe', [i - 1]: 'warn', [i - 2]: 'warn' }, { [i - 1]: '1 step', [i - 2]: '2 steps' }), vars: [{ name: 'i', value: i }], line: [8, 9], speaker: 'K', mood: 'happy', say: `For stair ${i} the last move has only two options: 1 step from stair ${i - 1} (${dp[i - 1]} ways), or 2 steps from stair ${i - 2} (${dp[i - 2]} ways). dp[${i}] = ${dp[i - 1]} + ${dp[i - 2]} = ${dp[i]}.` })
    done[i] = 'add'
  }
  snap({ cells: [], table: T({ ...done, [n]: 'add' }), vars: [{ name: 'n', value: n }], line: [10], speaker: 'K', mood: 'happy', say: `The table is full, and dp[${n}] is the answer. Answer = ${dp[n]}.` })
  return steps
}
