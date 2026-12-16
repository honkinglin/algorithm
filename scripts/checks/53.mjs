import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/53.md', tracer: 'maxSubArray', fn: 'maxSubArray', args: ['nums'],
  gen: () => ({ nums: ints(1 + rnd(10), -6, 6) }),
  brute: ({ nums }) => { let best = -Infinity; for (let i = 0; i < nums.length; i++) { let s = 0; for (let j = i; j < nums.length; j++) { s += nums[j]; best = Math.max(best, s) } } return best },
}
