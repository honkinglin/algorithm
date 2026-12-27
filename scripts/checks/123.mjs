import { rnd, ints } from './_gen.mjs'
const one = (p) => { let best = 0; for (let i = 0; i < p.length; i++) for (let j = i + 1; j < p.length; j++) best = Math.max(best, p[j] - p[i]); return best }
export default {
  page: 'docs/zh/dynamic-programming/123.md', tracer: 'stockTwice', fn: 'maxProfit', args: ['prices'],
  gen: () => ({ prices: ints(1 + rnd(8), 0, 20) }),
  brute: ({ prices: p }) => Math.max(...p.map((_, k) => one(p.slice(0, k + 1)) + one(p.slice(k + 1))), one(p)),
}
