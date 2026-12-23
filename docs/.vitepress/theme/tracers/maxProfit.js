// Leetcode 121 · 买卖股票的最佳时机
// 故事：每天问自己「如果今天卖，之前最便宜是多少钱」。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def maxProfit(self, prices: List[int]) -> int:
        low = inf
        best = 0
        for p in prices:
            low = min(low, p)
            best = max(best, p - low)
        return best
`

export function trace({ prices = [] } = {}) {
  const cells = prices.map(String)
  if (!cells.length) return only(cells, T('请输入至少一天的价格。', 'Enter at least one price.'))
  const { steps, snap } = makeRecorder(cells)
  let low = Infinity
  let lowAt = 0
  let best = 0
  let deal = null
  const vars = () => [{ name: 'low', value: low === Infinity ? '∞' : low }, { name: 'best', value: best }]
  snap({ vars: vars(), line: [3, 4], say: T('只能买一次、卖一次，而且要先买后卖。low 记「到目前为止最低价」，best 记「目前最多赚多少」。', 'Buy once, sell once, buying first. low is the lowest price so far, best is the largest profit so far.') })
  for (let i = 0; i < prices.length; i++) {
    const p = prices[i]
    const newLow = p < low
    if (newLow) { low = p; lowAt = i }
    const gain = p - low
    const rec = gain > best
    if (rec) { best = gain; deal = [lowAt, i] }
    snap({
      left: lowAt, right: i, best: deal, moodR: rec ? 'happy' : 'calm',
      marks: { [lowAt]: 'warn', [i]: 'probe' }, vars: vars(), line: [5, 6, 7], speaker: newLow ? 'L' : 'R', mood: rec ? 'happy' : 'calm',
      say: newLow
        ? T(`今天 ${p}，是目前最低价！小L 站到这里等着：以后卖出都从这天买。`, `Today is ${p}, the lowest so far! L moves here: any later sale buys on this day.`)
        : T(`今天 ${p}，今天卖能赚 ${p} − ${low} = ${gain}` + (rec ? '，刷新纪录 🎉' : `，没超过纪录 ${best}。`), `Today is ${p}; selling now earns ${p} − ${low} = ${gain}` + (rec ? ', a new record 🎉' : `, not above the record ${best}.`)),
    })
  }
  snap({ best: deal, vars: vars(), line: 8, mood: 'happy', say: deal ? T(`看完了。第 ${deal[0]} 天买、第 ${deal[1]} 天卖（绿色虚线）赚得最多。答案 = ${best}。`, `Done. Buying on day ${deal[0]} and selling on day ${deal[1]} (green dashes) earns the most. Answer = ${best}.`) : T('价格一路下跌，怎么买卖都赚不到，那就不交易。答案 = 0。', 'Prices never rise, so no trade can earn anything; do not trade. Answer = 0.') })
  return steps
}
