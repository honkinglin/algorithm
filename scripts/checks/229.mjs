import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/array/229.md', tracer: 'majorityTwo', fn: 'majorityElement', args: ['nums'], unordered: true,
  gen: () => ({ nums: ints(1 + rnd(12), 1, 2 + rnd(3)) }),
  brute: ({ nums }) => [...new Set(nums)].filter((c) => nums.filter((v) => v === c).length > Math.floor(nums.length / 3)),
}
