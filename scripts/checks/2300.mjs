import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/binary-search/2300.md', tracer: 'successfulPairs', fn: 'successfulPairs', args: ['spells', 'potions', 'success'],
  gen: () => ({ spells: ints(1 + rnd(4), 1, 9), potions: ints(1 + rnd(7), 1, 9), success: 1 + rnd(60) }),
  brute: ({ spells, potions, success }) => spells.map((s) => potions.filter((p) => s * p >= success).length),
}
