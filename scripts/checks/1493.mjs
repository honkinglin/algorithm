import { rnd, ints, ranges } from './_gen.mjs'
export default {
  page: 'docs/zh/sliding-window/1493.md', tracer: 'longestSubarray', fn: 'longestSubarray', args: ['nums'],
  gen: () => ({ nums: ints(1 + rnd(12), 0, 1) }),
  brute: ({ nums }) => Math.max(0, ...ranges(nums.length).filter(([i, j]) => nums.slice(i, j + 1).filter((x) => !x).length <= 1).map(([i, j]) => j - i)),
}
