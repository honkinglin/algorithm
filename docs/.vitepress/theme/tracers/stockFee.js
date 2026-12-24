// Leetcode 714 · 买卖股票的最佳时机含手续费
// 故事：每天只有两种身份：手里有股票，或者没有。各记下最多的钱。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def maxProfit(self, prices: List[int], fee: int) -> int:
        cash, hold = 0, -prices[0]
        for p in prices[1:]:
            cash = max(cash, hold + p - fee)
            hold = max(hold, cash - p)
        return cash
`

export function trace({ prices = [], fee = 0 } = {}) {
  if (!prices.length || prices.length > 10 || prices.some((p) => p < 1) || fee < 0) return only([], T('prices 是 1 到 10 个正整数，fee 不能是负数。', 'prices holds 1 to 10 positive integers and fee is not negative.'))
  const { steps, snap } = makeRecorder([])
  const cashRow = [0]
  const holdRow = [-prices[0]]
  const cols = prices.map((_, i) => i)
  const S = (i, o) => snap({ cells: [], table: { cols, rows: [{ label: T('价格', 'price'), cells: prices.map(String), marks: { [i]: 'probe' } }, { label: 'cash', cells: cols.map((k) => (cashRow[k] === undefined ? '' : String(cashRow[k]))), marks: {} }, { label: 'hold', cells: cols.map((k) => (holdRow[k] === undefined ? '' : String(holdRow[k]))), marks: {} }] }, ...o })
  S(0, { line: 3, speaker: 'K', say: T(`cash = 手里没股票时最多的钱，hold = 手里有股票时最多的钱。第 0 天买入就是 -${prices[0]}。卖出时付手续费 ${fee}。`, `cash is the most money while holding nothing, hold while holding a share. Buying on day 0 gives -${prices[0]}. Selling pays a fee of ${fee}.`) })
  let cash = 0
  let hold = -prices[0]
  for (let i = 1; i < prices.length; i++) {
    const p = prices[i]
    const oc = cash
    const oh = hold
    cash = Math.max(cash, hold + p - fee)
    hold = Math.max(hold, cash - p)
    cashRow[i] = cash
    holdRow[i] = hold
    S(i, { line: [4, 5, 6], speaker: 'K', mood: cash > oc ? 'happy' : 'calm', say: T(`价格 ${p}：${cash > oc ? `卖出更好，cash = ${cash}` : `不卖，cash 还是 ${cash}`}；${hold > oh ? `现在买入更好，hold = ${hold}` : `hold 保持 ${hold}`}。`, `Price ${p}: ${cash > oc ? `selling helps, cash = ${cash}` : `no sale, cash stays ${cash}`}; ${hold > oh ? `buying now is better, hold = ${hold}` : `hold stays ${hold}`}.`) })
  }
  S(prices.length - 1, { line: 7, speaker: 'K', mood: 'happy', say: T(`最后手里不留股票才划算。答案 = ${cash}。`, `It is best to end holding nothing. Answer = ${cash}.`) })
  return steps
}
