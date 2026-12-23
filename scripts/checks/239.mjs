import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/sliding-window/239.md', tracer: 'maxSlidingWindow', fn: 'maxSlidingWindow', args: ['nums', 'k'],
  gen: () => { const nums = ints(1 + rnd(10), -5, 9); return { nums, k: 1 + rnd(nums.length) } },
  brute: ({ nums, k }) => nums.slice(k - 1).map((_, i) => Math.max(...nums.slice(i, i + k))),
}
