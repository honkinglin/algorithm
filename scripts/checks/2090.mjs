import { rnd, ints, sum } from './_gen.mjs'
export default {
  page: 'docs/zh/sliding-window/2090.md', tracer: 'getAverages', fn: 'getAverages', args: ['nums', 'k'],
  gen: () => ({ nums: ints(1 + rnd(9), 0, 20), k: rnd(5) }),
  brute: ({ nums, k }) => nums.map((_, i) => (i - k < 0 || i + k >= nums.length ? -1 : Math.floor(sum(nums.slice(i - k, i + k + 1)) / (2 * k + 1)))),
}
