import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/prefix-sum/974.md', tracer: 'subarraysDivByK', fn: 'subarraysDivByK', args: ['nums', 'k'],
  gen: () => ({ nums: ints(1 + rnd(9), -6, 6), k: 1 + rnd(6) }),
  brute: ({ nums, k }) => { let c = 0; for (let i = 0; i < nums.length; i++) { let s = 0; for (let j = i; j < nums.length; j++) { s += nums[j]; if (s % k === 0) c++ } } return c },
}
