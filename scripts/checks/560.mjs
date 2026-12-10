import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/prefix-sum/560.md', tracer: 'subarraySum', fn: 'subarraySum', args: ['nums', 'k'],
  gen: () => ({ nums: ints(1 + rnd(9), -3, 3), k: rnd(7) - 3 }),
  brute: ({ nums, k }) => { let c = 0; for (let i = 0; i < nums.length; i++) { let s = 0; for (let j = i; j < nums.length; j++) { s += nums[j]; if (s === k) c++ } } return c },
}
