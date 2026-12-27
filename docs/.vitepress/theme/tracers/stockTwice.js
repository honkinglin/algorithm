// Leetcode 123 · 买卖股票的最佳时机 III
// 故事：钱包的四个状态：第一次买、第一次卖、第二次买、第二次卖，每天各自挑更好的。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def maxProfit(self, prices: List[int]) -> int:
        buy1 = buy2 = -inf
        sell1 = sell2 = 0
        for p in prices:
            buy1 = max(buy1, -p)
            sell1 = max(sell1, buy1 + p)
            buy2 = max(buy2, sell1 - p)
            sell2 = max(sell2, buy2 + p)
        return sell2
`

export function trace({ prices = [] } = {}) {
  const P = [...prices]
  if (!P.length || P.length > 8 || P.some((p) => p < 0 || p > 99)) return only([], T('请输入 1 到 8 天的价格（0 到 99）。', 'Enter 1 to 8 daily prices from 0 to 99.'))
  const { steps, snap } = makeRecorder([])
  const names = ['buy1', 'sell1', 'buy2', 'sell2']
  const hist = names.map(() => Array(P.length).fill(null))
  const s = [-Infinity, 0, -Infinity, 0]
  const S = (day, marks, o) => snap({ cells: [], table: { cols: P.map((_, i) => i), rows: [{ label: 'price', cells: P.map(String), marks: day >= 0 ? { [day]: 'probe' } : {} }, ...names.map((n, k) => ({ label: n, cells: hist[k].map((v) => (v === null ? '' : String(v))), marks: marks(k) }))] }, ...o })
  S(-1, () => ({}), { line: [3, 4], speaker: 'K', say: T('四个状态表示做完这一步后手里最多的钱（起始为 0）。', 'Each of the four states is the most money held after that action, starting from 0.') })
  P.forEach((p, i) => {
    s[0] = Math.max(s[0], -p)
    s[1] = Math.max(s[1], s[0] + p)
    s[2] = Math.max(s[2], s[1] - p)
    s[3] = Math.max(s[3], s[2] + p)
    s.forEach((v, k) => { hist[k][i] = v })
    S(i, () => ({ [i]: 'add' }), { line: [6, 7, 8, 9], speaker: 'K', say: T(`第 ${i} 天价格 ${p}：依次更新为 ${s.join('、')}。`, `Day ${i}, price ${p}: the states become ${s.join(', ')}.`) })
  })
  S(-1, (k) => (k === 3 ? { [P.length - 1]: 'add' } : {}), { line: 10, speaker: 'K', mood: 'happy', say: T(`sell2 就是最多两笔交易的最大利润。答案 = ${s[3]}。`, `sell2 is the best profit with at most two trades. Answer = ${s[3]}.`) })
  return steps
}
