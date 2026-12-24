import { rnd, ints, ranges } from './_gen.mjs'
export default {
  page: 'docs/zh/queue/2762.md', tracer: 'continuousSubarrays', fn: 'continuousSubarrays', args: ['nums'],
  gen: () => ({ nums: ints(1 + rnd(12), 1, 7) }),
  brute: ({ nums }) => ranges(nums.length).filter(([i, j]) => { const s = nums.slice(i, j + 1); return Math.max(...s) - Math.min(...s) <= 2 }).length,
}
