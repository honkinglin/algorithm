import { rnd, ints } from './_gen.mjs'
const best = (p, i, k, hold) => (i === p.length ? 0 : Math.max(best(p, i + 1, k, hold), hold === null ? (k ? best(p, i + 1, k, p[i]) : 0) : p[i] - hold + best(p, i + 1, k - 1, null)))
export default {
  page: 'docs/zh/dynamic-programming/188.md', tracer: 'stockK', fn: 'maxProfit', args: ['k', 'prices'],
  gen: () => ({ k: 1 + rnd(3), prices: ints(1 + rnd(8), 0, 20) }),
  brute: ({ k, prices }) => best(prices, 0, k, null),
}
