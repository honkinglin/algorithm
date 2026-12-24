import { rnd, ints, ranges, sum } from './_gen.mjs'
export default {
  page: 'docs/zh/queue/862.md', tracer: 'shortestSubarrayK', fn: 'shortestSubarray', args: ['nums', 'k'],
  gen: () => ({ nums: ints(1 + rnd(10), -5, 8), k: 1 + rnd(15) }),
  brute: ({ nums, k }) => { const l = ranges(nums.length).filter(([i, j]) => sum(nums.slice(i, j + 1)) >= k).map(([i, j]) => j - i + 1); return l.length ? Math.min(...l) : -1 },
}
