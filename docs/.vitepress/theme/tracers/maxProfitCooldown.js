// Leetcode 309 · 买卖股票的最佳时机含冷冻期
// 故事：每天只有三种身份：手里有股、今天刚卖、空闲观望。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def maxProfit(self, prices: List[int]) -> int:
        hold, sold, rest = -inf, 0, 0
        for p in prices:
            hold, sold, rest = max(hold, rest - p), hold + p, max(rest, sold)
        return max(sold, rest)
`

export function trace({ prices = [] } = {}) {
  if (!prices.length || prices.length > 8 || prices.some((v) => v < 0)) return only([], T('请输入 1 到 8 个非负价格。', 'Enter 1 to 8 non-negative prices.'))
  const { steps, snap } = makeRecorder([])
  const hold = []
  const sold = []
  const rest = []
  let h = -Infinity
  let s = 0
  let r = 0
  const fmt = (v) => (v === -Infinity ? '-inf' : String(v))
  const S = (i, o) => snap({
    cells: [],
    table: { cols: prices.map((_, k) => k), rows: [{ label: 'price', cells: prices.map(String), marks: i === null ? {} : { [i]: 'probe' } }, ...[['hold', hold], ['sold', sold], ['rest', rest]].map(([label, a]) => ({ label, cells: prices.map((_, k) => (k < a.length ? fmt(a[k]) : '')), marks: i === null ? {} : { [i]: 'add' } }))] },
    vars: [{ name: 'hold', value: fmt(h) }, { name: 'sold', value: s }, { name: 'rest', value: r }],
    ...o,
  })
  S(null, { line: 3, speaker: 'K', say: T('hold 是持股时的最大收益，sold 是今天刚卖出，rest 是空手且能买入。卖出后要歇一天。', 'hold is the best profit while holding, sold means sold today, rest means empty-handed and free to buy. A sale forces one day off.') })
  prices.forEach((p, i) => {
    const nh = Math.max(h, r - p)
    const ns = h + p
    const nr = Math.max(r, s)
    h = nh
    s = ns
    r = nr
    hold.push(h)
    sold.push(s)
    rest.push(r)
    S(i, { line: [4, 5], speaker: 'K', say: T(`价格 ${p}：hold = ${fmt(h)}，sold = ${fmt(s)}，rest = ${r}。`, `Price ${p}: hold = ${fmt(h)}, sold = ${fmt(s)}, rest = ${r}.`) })
  })
  S(null, { line: 6, speaker: 'K', mood: 'happy', say: T(`最后手里不该留股票，取 sold 和 rest 的较大值。答案 = ${Math.max(s, r)}。`, `Do not end holding a share: take the larger of sold and rest. Answer = ${Math.max(s, r)}.`) })
  return steps
}
