import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/prefix-sum/1732.md', tracer: 'largestAltitude', fn: 'largestAltitude', args: ['gain'],
  gen: () => ({ gain: ints(1 + rnd(9), -5, 5) }),
  brute: ({ gain }) => { let h = 0, c = 0; for (const g of gain) { c += g; h = Math.max(h, c) } return h },
}
