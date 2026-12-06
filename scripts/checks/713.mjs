import { rnd, ints, ranges } from './_gen.mjs'
export default {
  page: 'docs/zh/sliding-window/713.md', tracer: 'numSubarrayProductLessThanK', fn: 'numSubarrayProductLessThanK', args: ['nums', 'k'],
  gen: () => ({ nums: ints(1 + rnd(9), 1, 9), k: rnd(60) }),
  brute: ({ nums, k }) => ranges(nums.length).filter(([i, j]) => nums.slice(i, j + 1).reduce((a, b) => a * b, 1) < k).length,
}
