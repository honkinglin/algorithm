import { rnd, ints, ranges } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/413.md', tracer: 'arithmeticSlices', fn: 'numberOfArithmeticSlices', args: ['nums'],
  gen: () => ({ nums: ints(1 + rnd(10), 1, 4) }),
  brute: ({ nums }) => ranges(nums.length).filter(([i, j]) => j - i >= 2 && nums.slice(i + 2, j + 1).every((x, k) => x - nums[i + k + 1] === nums[i + 1] - nums[i])).length,
}
