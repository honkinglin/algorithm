import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/300.md', tracer: 'lengthOfLIS', fn: 'lengthOfLIS', args: ['nums'],
  gen: () => ({ nums: ints(1 + rnd(10), -5, 9) }),
  brute: ({ nums }) => { let best = 0; for (let m = 1; m < 1 << nums.length; m++) { const p = nums.filter((_, i) => (m >> i) & 1); if (p.every((v, i) => !i || p[i - 1] < v)) best = Math.max(best, p.length) } return best },
}
