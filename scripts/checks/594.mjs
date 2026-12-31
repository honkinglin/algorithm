import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/hash-table/594.md', tracer: 'harmonious', fn: 'findLHS', args: ['nums'],
  gen: () => ({ nums: ints(1 + rnd(10), -2, 3) }),
  brute: ({ nums }) => { let best = 0; for (let m = 1; m < 1 << nums.length; m++) { const s = nums.filter((_, i) => (m >> i) & 1); if (Math.max(...s) - Math.min(...s) === 1) best = Math.max(best, s.length) } return best },
}
