// Leetcode 122 · 买卖股票的最佳时机 II
// 故事：爬山只算上坡：每一段向上走的高度都收进口袋。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def maxProfit(self, prices: List[int]) -> int:
        profit = 0
        for i in range(1, len(prices)):
            if prices[i] > prices[i - 1]:
                profit += prices[i] - prices[i - 1]
        return profit
`

export function trace({ prices = [] } = {}) {
  if (!prices.length || prices.length > 10) return only([], T('请输入 1 到 10 个价格。', 'Enter 1 to 10 prices.'))
  const { steps, snap } = makeRecorder(prices.map(String))
  let profit = 0
  const S = (i, o) => snap({ pointers: [{ name: 'i', index: i }], vars: [{ name: 'profit', value: profit }], ...o })
  S(0, { line: 3, speaker: 'K', say: T('可以反复买卖，手里最多一股。只要明天更贵，这段差价就能赚到。', 'You may trade repeatedly, holding at most one share. Whenever tomorrow is dearer, that rise can be earned.') })
  for (let i = 1; i < prices.length; i++) {
    const d = prices[i] - prices[i - 1]
    if (d > 0) {
      profit += d
      S(i, { line: [5, 6], speaker: 'K', mood: 'happy', window: [i - 1, i], say: T(`从 ${prices[i - 1]} 涨到 ${prices[i]}，收下 ${d}，累计 ${profit}。`, `Up from ${prices[i - 1]} to ${prices[i]}: take ${d}, total ${profit}.`) })
    } else {
      S(i, { line: [4, 5], speaker: 'K', window: [i - 1, i], say: T(`从 ${prices[i - 1]} 到 ${prices[i]} 没有上涨，这一段不参与。`, `From ${prices[i - 1]} to ${prices[i]} is no rise, so sit this one out.`) })
    }
  }
  S(prices.length - 1, { line: 7, speaker: 'K', mood: 'happy', say: T(`所有上坡都收完了。答案 = ${profit}。`, `Every uphill stretch is collected. Answer = ${profit}.`) })
  return steps
}
