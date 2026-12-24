import { rnd, ints, ranges } from './_gen.mjs'
export default {
  page: 'docs/zh/two-pointer/1793.md', tracer: 'goodSubarray', fn: 'maximumScore', args: ['nums', 'k'],
  gen: () => { const nums = ints(1 + rnd(10), 1, 9); return { nums, k: rnd(nums.length) } },
  brute: ({ nums, k }) => Math.max(...ranges(nums.length).filter(([i, j]) => i <= k && k <= j).map(([i, j]) => Math.min(...nums.slice(i, j + 1)) * (j - i + 1))),
}
