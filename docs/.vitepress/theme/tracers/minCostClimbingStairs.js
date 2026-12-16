// Leetcode 746 · 使用最小花费爬楼梯
// 故事：每阶台阶有过路费，付了就能迈 1 步或 2 步。到第 i 阶的最少花费 = 从前面哪一阶过来更便宜。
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
  if (cost.length < 2) return only([], '台阶数至少要 2 阶（输入至少 2 个数）。')
  if (cost.length > 14) return only([], '最多 14 个台阶。')
  const n = cost.length
  const dp = Array(n + 1).fill('')
  dp[0] = 0
  dp[1] = 0
  const { steps, snap } = makeRecorder([])
  const T = (dm, cm, notes) => ({ cols: Array.from({ length: n + 1 }, (_, i) => (i === n ? '楼顶' : i)), rows: [{ label: 'cost', cells: [...cost, '—'], marks: { ...cm, [n]: 'drop' } }, { label: 'dp', cells: [...dp], marks: dm, notes }] })
  snap({ cells: [], table: T({ 0: 'add', 1: 'add' }, {}), vars: [], line: [3, 4], speaker: 'K', say: `dp[i] 表示「站到第 i 阶需要的最少花费」。可以从第 0 阶或第 1 阶出发，不用花钱，所以 dp[0] = dp[1] = 0。楼顶是第 ${n} 阶（上面一排的「—」，它没有过路费）。` })
  const done = { 0: 'add', 1: 'add' }
  for (let i = 2; i <= n; i++) {
    const a = dp[i - 1] + cost[i - 1]
    const b = dp[i - 2] + cost[i - 2]
    dp[i] = Math.min(a, b)
    snap({ cells: [], table: T({ ...done, [i]: 'probe', [i - 1]: 'warn', [i - 2]: 'warn' }, { [i]: a <= b ? '← 上一阶' : '← 上两阶' }, { [i - 1]: 'warn', [i - 2]: 'warn' }), vars: [{ name: 'i', value: i }], line: [5, 6], speaker: 'K', mood: 'happy', say: `到第 ${i} 阶：从第 ${i - 1} 阶过来，要付第 ${i - 1} 阶的过路费：dp[${i - 1}] + cost[${i - 1}] = ${dp[i - 1]} + ${cost[i - 1]} = ${a}；从第 ${i - 2} 阶过来：dp[${i - 2}] + cost[${i - 2}] = ${dp[i - 2]} + ${cost[i - 2]} = ${b}。取小的：dp[${i}] = ${dp[i]}。` })
    done[i] = 'add'
  }
  snap({ cells: [], table: T({ ...done }, {}), vars: [], line: [7], speaker: 'K', mood: 'happy', say: `楼顶是第 ${n} 阶，dp[${n}] 就是答案。答案 = ${dp[n]}。` })
  return steps
}
