import { rnd, ints, ranges } from './_gen.mjs'
export default {
  page: 'docs/zh/sliding-window/1004.md', tracer: 'longestOnes', fn: 'longestOnes', args: ['nums', 'k'],
  gen: () => ({ nums: ints(1 + rnd(12), 0, 1), k: rnd(3) }),
  brute: ({ nums, k }) => Math.max(0, ...ranges(nums.length).filter(([i, j]) => nums.slice(i, j + 1).filter((x) => !x).length <= k).map(([i, j]) => j - i + 1)),
}
