import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/309.md', tracer: 'maxProfitCooldown', fn: 'maxProfit', args: ['prices'],
  gen: () => ({ prices: ints(1 + rnd(8), 0, 9) }),
  // 枚举所有「买入日 < 卖出日」的交易组合
  brute: ({ prices }) => { const n = prices.length; const f = (d) => { let best = 0; for (let b = d; b < n; b++) for (let s = b + 1; s < n; s++) best = Math.max(best, prices[s] - prices[b] + f(s + 2)); return best }; return f(0) },
}
