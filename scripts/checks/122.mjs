import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/array/122.md', tracer: 'maxProfitII', fn: 'maxProfit', args: ['prices'],
  gen: () => ({ prices: ints(1 + rnd(10), 0, 9) }),
  // 每天两种状态：持股 / 不持股
  brute: ({ prices }) => { let free = 0, hold = -Infinity; for (const p of prices) [free, hold] = [Math.max(free, hold + p), Math.max(hold, free - p)]; return free },
}
