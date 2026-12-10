import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/prefix-sum/930.md', tracer: 'numSubarraysWithSum', fn: 'numSubarraysWithSum', args: ['nums', 'goal'],
  gen: () => ({ nums: ints(1 + rnd(9), 0, 1), goal: rnd(4) }),
  brute: ({ nums, goal }) => { let c = 0; for (let i = 0; i < nums.length; i++) { let s = 0; for (let j = i; j < nums.length; j++) { s += nums[j]; if (s === goal) c++ } } return c },
}
