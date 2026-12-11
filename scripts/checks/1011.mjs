import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/binary-search/1011.md', tracer: 'shipWithinDays', fn: 'shipWithinDays', args: ['weights', 'days'],
  gen: () => { const weights = ints(1 + rnd(9), 1, 20); return { weights, days: 1 + rnd(weights.length) } },
  brute: ({ weights, days }) => {
    for (let c = Math.max(...weights); ; c++) { let d = 1, l = 0; for (const w of weights) { if (l + w > c) { d++; l = 0 } l += w } if (d <= days) return c }
  },
}
