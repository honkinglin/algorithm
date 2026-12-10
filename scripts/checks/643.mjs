import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/sliding-window/643.md', tracer: 'findMaxAverage', fn: 'findMaxAverage', args: ['nums', 'k'],
  gen: () => { const nums = ints(1 + rnd(9), -6, 9); return { nums, k: 1 + rnd(nums.length) } },
  brute: ({ nums, k }) => { let b = -Infinity; for (let i = 0; i + k <= nums.length; i++) b = Math.max(b, nums.slice(i, i + k).reduce((x, y) => x + y, 0)); return b / k },
}
