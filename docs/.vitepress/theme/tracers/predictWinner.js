// Leetcode 486 · 预测赢家
// 故事：两人轮流从两端拿数，每个人只关心「我能比对手多拿多少」。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def predictTheWinner(self, nums: List[int]) -> bool:
        n = len(nums)
        dp = [[0] * n for _ in range(n)]
        for i in range(n):
            dp[i][i] = nums[i]
        for i in range(n - 2, -1, -1):
            for j in range(i + 1, n):
                dp[i][j] = max(nums[i] - dp[i + 1][j], nums[j] - dp[i][j - 1])
        return dp[0][n - 1] >= 0
`

// 486 和 877 共用：区间 DP，dp = 先手比后手多拿多少
export function duel(a, snap, lines, finish) {
  const n = a.length
  const dp = Array.from({ length: n }, () => Array(n).fill(null))
  for (let i = 0; i < n; i++) dp[i][i] = a[i]
  const S = (ci, cj, o) => snap({ cells: [], table: { cols: a.map((v, j) => `${j}:${v}`), rows: dp.map((r, i) => ({ label: `${i}:${a[i]}`, cells: r.map((v, j) => (j < i ? '-' : v === null ? '' : String(v))), marks: ci === i ? { [cj]: 'probe' } : {} })) }, ...o })
  S(null, null, { line: lines.init, speaker: 'K', say: T('dp[i][j]：只剩下标 i 到 j 时，先手最多能比后手多拿多少。只剩一个数时就是它本身。', 'dp[i][j] is how far ahead the player to move can finish with indices i..j. With one number it is that number.') })
  for (let i = n - 2; i >= 0; i--) {
    for (let j = i + 1; j < n; j++) {
      const left = a[i] - dp[i + 1][j]
      const right = a[j] - dp[i][j - 1]
      dp[i][j] = Math.max(left, right)
      S(i, j, { line: lines.step, speaker: 'K', say: T(`区间 ${i}..${j}：拿左边 ${a[i]} 得 ${a[i]} - (${dp[i + 1][j]}) = ${left}；拿右边 ${a[j]} 得 ${a[j]} - (${dp[i][j - 1]}) = ${right}。取大的 ${dp[i][j]}。`, `Range ${i}..${j}: taking the left ${a[i]} gives ${a[i]} - (${dp[i + 1][j]}) = ${left}; the right ${a[j]} gives ${a[j]} - (${dp[i][j - 1]}) = ${right}. Keep ${dp[i][j]}.`) })
    }
  }
  const v = dp[0][n - 1]
  S(0, n - 1, { line: lines.end, speaker: 'K', mood: 'happy', say: finish(v) })
}

export function trace({ nums = [] } = {}) {
  if (!nums.length || nums.length > 7 || nums.some((x) => x < 0)) return only([], T('请输入 1 到 7 个非负整数。', 'Enter 1 to 7 non-negative integers.'))
  const { steps, snap } = makeRecorder([])
  duel(nums, snap, { init: [3, 4, 5, 6], step: [7, 8, 9], end: 10 }, (v) => T(`先手的净胜分是 ${v}。${v >= 0 ? '不输就算赢。' : '后手更强。'}答案 = ${v >= 0}。`, `The first player's lead is ${v}. ${v >= 0 ? 'A tie counts as a win.' : 'The second player is stronger.'} Answer = ${v >= 0}.`))
  return steps
}
