import { rnd, ints, sum } from './_gen.mjs'
const go = (a) => (a.length ? Math.max(a[0] - go(a.slice(1)), a.at(-1) - go(a.slice(0, -1))) : 0)
export default {
  page: 'docs/zh/dynamic-programming/877.md', tracer: 'stoneGame', fn: 'stoneGame', args: ['piles'],
  gen: () => { const piles = ints(2 * (1 + rnd(3)), 1, 20); if (sum(piles) % 2 === 0) piles[0]++; return { piles } },
  brute: ({ piles }) => go(piles) > 0,
}
