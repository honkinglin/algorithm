import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/binary-search/2594.md', tracer: 'repairCars', fn: 'repairCars', args: ['ranks', 'cars'],
  gen: () => ({ ranks: ints(1 + rnd(4), 1, 8), cars: 1 + rnd(12) }),
  brute: ({ ranks, cars }) => { for (let t = 1; ; t++) if (ranks.reduce((a, r) => a + Math.floor(Math.sqrt(Math.floor(t / r))), 0) >= cars) return t },
}
