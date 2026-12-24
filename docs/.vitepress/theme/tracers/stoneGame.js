// Leetcode 877 · 石子游戏
// 故事：和预测赢家一样的拿法，算出先手净胜多少。
import { makeRecorder, only } from './_kit.js'
import { duel } from './predictWinner.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def stoneGame(self, piles: List[int]) -> bool:
        n = len(piles)
        dp = piles[:]
        for i in range(n - 2, -1, -1):
            for j in range(i + 1, n):
                dp[j] = max(piles[i] - dp[j], piles[j] - dp[j - 1])
        return dp[n - 1] > 0
`

export function trace({ piles = [] } = {}) {
  const n = piles.length
  if (n < 2 || n > 6 || n % 2 || piles.some((x) => x < 1) || piles.reduce((a, b) => a + b, 0) % 2 === 0) return only([], T('piles 要有偶数堆（2 到 6 堆），每堆是正整数，总数是奇数。', 'piles must have an even number of piles (2 to 6), each positive, with an odd total.'))
  const { steps, snap } = makeRecorder([])
  duel(piles, snap, { init: [3, 4], step: [5, 6, 7], end: 8 }, (v) => T(`先手净胜 ${v} 颗。答案 = ${v > 0}。`, `The first player finishes ${v} stones ahead. Answer = ${v > 0}.`))
  return steps
}
