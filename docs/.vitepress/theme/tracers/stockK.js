// Leetcode 188 · 买卖股票的最佳时机 IV
// 故事：钱包分成 k 轮，每一轮都有「买了」和「卖了」两个状态。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def maxProfit(self, k: int, prices: List[int]) -> int:
        buy = [-inf] * (k + 1)
        sell = [0] * (k + 1)
        for p in prices:
            for t in range(1, k + 1):
                buy[t] = max(buy[t], sell[t - 1] - p)
                sell[t] = max(sell[t], buy[t] + p)
        return sell[k]
`

export function trace({ k = 1, prices = [] } = {}) {
  const P = [...prices]
  const K = Number(k)
  if (!Number.isInteger(K) || K < 1 || K > 3 || !P.length || P.length > 8 || P.some((p) => p < 0 || p > 99)) return only([], T('k 在 1 到 3 之间，价格 1 到 8 天（0 到 99）。', 'k is 1 to 3 and there are 1 to 8 daily prices from 0 to 99.'))
  const { steps, snap } = makeRecorder([])
  const buy = Array(K + 1).fill(-Infinity)
  const sell = Array(K + 1).fill(0)
  const names = []
  for (let t = 1; t <= K; t++) names.push(['buy' + t, buy, t], ['sell' + t, sell, t])
  const hist = names.map(() => Array(P.length).fill(null))
  const S = (day, marks, o) => snap({ cells: [], table: { cols: P.map((_, i) => i), rows: [{ label: 'price', cells: P.map(String), marks: day >= 0 ? { [day]: 'probe' } : {} }, ...names.map(([n], r) => ({ label: n, cells: hist[r].map((v) => (v === null ? '' : String(v))), marks: marks(r) }))] }, ...o })
  S(-1, () => ({}), { line: [3, 4], speaker: 'K', say: T(`最多 ${K} 笔交易：第 t 笔的买入要用第 t-1 笔卖出后的钱。`, `At most ${K} trades: the t-th buy spends the money left after sale t-1.`) })
  P.forEach((p, i) => {
    for (let t = 1; t <= K; t++) {
      buy[t] = Math.max(buy[t], sell[t - 1] - p)
      sell[t] = Math.max(sell[t], buy[t] + p)
    }
    names.forEach(([, a, t], r) => { hist[r][i] = a[t] })
    S(i, () => ({ [i]: 'add' }), { line: [6, 7, 8], speaker: 'K', say: T(`第 ${i} 天价格 ${p}：各轮依次更新。`, `Day ${i}, price ${p}: update every round in order.`) })
  })
  S(-1, (r) => (r === names.length - 1 ? { [P.length - 1]: 'add' } : {}), { line: 9, speaker: 'K', mood: 'happy', say: T(`sell${K} 是最后的结果。答案 = ${sell[K]}。`, `sell${K} holds the result. Answer = ${sell[K]}.`) })
  return steps
}
