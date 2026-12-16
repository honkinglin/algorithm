import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/198.md', tracer: 'rob', fn: 'rob', args: ['nums'],
  gen: () => ({ nums: ints(1 + rnd(10), 0, 9) }),
  brute: ({ nums }) => { let best = 0; for (let m = 0; m < 1 << nums.length; m++) { if (m & (m >> 1)) continue; let s = 0; for (let i = 0; i < nums.length; i++) if (m >> i & 1) s += nums[i]; best = Math.max(best, s) } return best },
}
