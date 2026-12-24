import { rnd, ints, ranges } from './_gen.mjs'
export default {
  page: 'docs/zh/queue/1438.md', tracer: 'limitSubarray', fn: 'longestSubarray', args: ['nums', 'limit'],
  gen: () => ({ nums: ints(1 + rnd(12), 1, 9), limit: rnd(6) }),
  brute: ({ nums, limit }) => Math.max(...ranges(nums.length).map(([i, j]) => nums.slice(i, j + 1)).filter((s) => Math.max(...s) - Math.min(...s) <= limit).map((s) => s.length)),
}
