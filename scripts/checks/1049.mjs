import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/1049.md', tracer: 'lastStoneII', fn: 'lastStoneWeightII', args: ['stones'],
  gen: () => ({ stones: ints(1 + rnd(8), 1, 40) }),
  brute: ({ stones }) => { let best = Infinity; for (let m = 0; m < 1 << stones.length; m++) best = Math.min(best, Math.abs(stones.reduce((a, x, i) => a + ((m >> i) & 1 ? x : -x), 0))); return best },
}
