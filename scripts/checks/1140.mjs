import { rnd, ints, sum } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/1140.md', tracer: 'stoneGameII', fn: 'stoneGameII', args: ['piles'],
  gen: () => ({ piles: ints(1 + rnd(8), 1, 20) }),
  brute: ({ piles }) => { const diff = (i, m) => { let best = -Infinity; for (let x = 1; x <= 2 * m && i + x <= piles.length; x++) best = Math.max(best, sum(piles.slice(i, i + x)) - (i + x < piles.length ? diff(i + x, Math.max(m, x)) : 0)); return best }; return (sum(piles) + diff(0, 1)) / 2 },
}
