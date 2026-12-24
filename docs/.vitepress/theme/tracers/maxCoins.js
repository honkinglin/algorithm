// Leetcode 312 · 戳气球
// 故事：倒着想：先定「哪个气球最后一个戳」，两边就互不打扰了。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def maxCoins(self, nums: List[int]) -> int:
        a = [1] + nums + [1]
        n = len(a)
        dp = [[0] * n for _ in range(n)]
        for gap in range(2, n):
            for i in range(n - gap):
                j = i + gap
                for k in range(i + 1, j):
                    cur = dp[i][k] + a[i] * a[k] * a[j] + dp[k][j]
                    dp[i][j] = max(dp[i][j], cur)
        return dp[0][n - 1]
`

export function trace({ nums = [] } = {}) {
  if (!nums.length || nums.length > 5 || nums.some((x) => x < 0 || x > 20)) return only([], T('请输入 1 到 5 个气球，数字在 0 到 20 之间。', 'Enter 1 to 5 balloons with numbers from 0 to 20.'))
  const a = [1, ...nums, 1]
  const n = a.length
  const { steps, snap } = makeRecorder([])
  const dp = Array.from({ length: n }, () => Array(n).fill(0))
  const known = dp.map((r, i) => r.map((_, j) => j - i < 2))
  const S = (ci, cj, k, o) => snap({
    cells: [],
    table: { cols: a.map((v, j) => `${j}:${v}`), rows: dp.map((r, i) => ({ label: `${i}:${a[i]}`, cells: r.map((v, j) => (j <= i ? '-' : known[i][j] ? String(v) : '')), marks: Object.fromEntries(r.map((_, j) => [j, i === ci && j === cj ? 'probe' : (i === ci && j === k) || (i === k && j === cj) ? 'warn' : null]).filter((e) => e[1])) })) },
    ...o,
  })
  S(null, null, null, { line: [3, 4, 5], speaker: 'K', say: T('两头各补一个 1。dp[i][j] 表示把 i 和 j 之间（不含两端）的气球全戳光最多得多少。相邻的格子里没有气球，是 0。', 'Pad both ends with 1. dp[i][j] is the most coins from bursting every balloon strictly between i and j. Neighbours have none, so 0.') })
  for (let gap = 2; gap < n; gap++) {
    for (let i = 0; i + gap < n; i++) {
      const j = i + gap
      let best = -1
      let pick = i + 1
      for (let k = i + 1; k < j; k++) {
        const cur = dp[i][k] + a[i] * a[k] * a[j] + dp[k][j]
        if (cur > best) {
          best = cur
          pick = k
        }
      }
      dp[i][j] = best
      known[i][j] = true
      S(i, j, pick, { line: [9, 10, 11], speaker: 'K', say: T(`区间 (${i},${j})：让 ${pick} 号气球最后戳最划算，${dp[i][pick]} + ${a[i]}×${a[pick]}×${a[j]} + ${dp[pick][j]} = ${best}。`, `Range (${i},${j}): bursting balloon ${pick} last is best, ${dp[i][pick]} + ${a[i]}×${a[pick]}×${a[j]} + ${dp[pick][j]} = ${best}.`) })
    }
  }
  S(0, n - 1, null, { line: 12, speaker: 'K', mood: 'happy', say: T(`整个区间的结果在右上角。答案 = ${dp[0][n - 1]}。`, `The whole range sits in the top-right corner. Answer = ${dp[0][n - 1]}.`) })
  return steps
}
