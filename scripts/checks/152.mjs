import { rnd, ints, ranges } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/152.md', tracer: 'maxProduct', fn: 'maxProduct', args: ['nums'],
  gen: () => ({ nums: ints(1 + rnd(9), -4, 4) }),
  brute: ({ nums }) => Math.max(...ranges(nums.length).map(([i, j]) => nums.slice(i, j + 1).reduce((a, b) => a * b, 1))) + 0,
}
