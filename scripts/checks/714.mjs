import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/714.md', tracer: 'stockFee', fn: 'maxProfit', args: ['prices', 'fee'],
  gen: () => ({ prices: ints(1 + rnd(10), 1, 20), fee: rnd(5) }),
  brute: ({ prices, fee }) => { const go = (i, holding) => (i === prices.length ? 0 : Math.max(go(i + 1, holding), holding ? prices[i] - fee + go(i + 1, false) : -prices[i] + go(i + 1, true))); return go(0, false) },
}
