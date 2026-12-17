import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/heap/215.md', tracer: 'findKthLargest', fn: 'findKthLargest', args: ['nums', 'k'],
  gen: () => { const nums = ints(1 + rnd(8), 1, 9); return { nums, k: 1 + rnd(nums.length) } },
  brute: ({ nums, k }) => [...nums].sort((a, b) => b - a)[k - 1],
}
