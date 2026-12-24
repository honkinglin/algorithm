import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/queue/1696.md', tracer: 'jumpGameVI', fn: 'maxResult', args: ['nums', 'k'],
  gen: () => ({ nums: ints(1 + rnd(10), -9, 9), k: 1 + rnd(4) }),
  brute: ({ nums, k }) => { const go = (i) => (i === nums.length - 1 ? nums[i] : nums[i] + Math.max(...Array.from({ length: Math.min(k, nums.length - 1 - i) }, (_, s) => go(i + s + 1)))); return go(0) },
}
