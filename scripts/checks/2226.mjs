import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/binary-search/2226.md', tracer: 'maximumCandies', fn: 'maximumCandies', args: ['candies', 'k'],
  gen: () => ({ candies: ints(1 + rnd(4), 1, 20), k: 1 + rnd(12) }),
  brute: ({ candies, k }) => { let best = 0; for (let x = 1; x <= 20; x++) if (candies.reduce((a, c) => a + Math.floor(c / x), 0) >= k) best = x; return best },
}
