import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/array/121.md', tracer: 'maxProfit', fn: 'maxProfit', args: ['prices'],
  gen: () => ({ prices: ints(1 + rnd(10), 0, 9) }),
  brute: ({ prices }) => Math.max(0, ...prices.flatMap((b, i) => prices.slice(i + 1).map((s) => s - b))),
}
