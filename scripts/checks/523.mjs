import { rnd, ints, ranges } from './_gen.mjs'
export default {
  page: 'docs/zh/prefix-sum/523.md', tracer: 'subarraySumMultiple', fn: 'checkSubarraySum', args: ['nums', 'k'],
  gen: () => ({ nums: ints(1 + rnd(8), 0, 9), k: 1 + rnd(12) }),
  brute: ({ nums, k }) => ranges(nums.length).some(([i, j]) => j > i && nums.slice(i, j + 1).reduce((a, b) => a + b, 0) % k === 0),
}
