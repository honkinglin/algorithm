import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/binary-search/875.md', tracer: 'minEatingSpeed', fn: 'minEatingSpeed', args: ['piles', 'h'],
  gen: () => { const piles = ints(1 + rnd(5), 1, 30); return { piles, h: piles.length + rnd(12) } },
  brute: ({ piles, h }) => { for (let k = 1; ; k++) if (piles.reduce((a, p) => a + Math.ceil(p / k), 0) <= h) return k },
}
